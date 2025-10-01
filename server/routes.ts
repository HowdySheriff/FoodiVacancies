import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCollectionSchema } from "@shared/schema";
import { z } from "zod";

const FOODIVERSE_API_URL = "https://api-qa.foodiverse.net";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      const response = await fetch(`${FOODIVERSE_API_URL}/api/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return res.status(response.status).json({
          message: data.message || "Login failed",
        });
      }

      if (data.status === "success" && data.data?.token?.access_token) {
        req.session.foodiverseToken = data.data.token.access_token;
        req.session.foodiverseUser = data.data.user;

        return res.json({
          success: true,
          user: data.data.user,
        });
      }

      return res.status(401).json({ message: "Invalid credentials" });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    try {
      const token = req.session.foodiverseToken;

      if (token) {
        try {
          await fetch(`${FOODIVERSE_API_URL}/api/user/logout`, {
            method: "GET",
            headers: {
              AuthorizationToken: `Bearer ${token}`,
            },
          });
        } catch (error) {
          console.error("Foodiverse logout error:", error);
        }
      }

      req.session.destroy((err) => {
        if (err) {
          console.error("Session destroy error:", err);
          return res.status(500).json({ message: "Logout failed" });
        }
        res.clearCookie("connect.sid");
        return res.json({ success: true });
      });
    } catch (error) {
      console.error("Logout error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/auth/me", (req, res) => {
    if (req.session.foodiverseUser) {
      return res.json({
        authenticated: true,
        user: req.session.foodiverseUser,
      });
    }
    return res.json({ authenticated: false });
  });

  // Collections bulk upload endpoint (requires API key)
  app.post("/api/collections/bulk", async (req, res) => {
    try {
      const apiKey = req.headers.authorization?.replace("Bearer ", "");
      const expectedApiKey = process.env.COLLECTIONS_API_KEY;

      if (!expectedApiKey) {
        console.error("COLLECTIONS_API_KEY not configured");
        return res.status(500).json({ message: "API key not configured on server" });
      }

      if (!apiKey || apiKey !== expectedApiKey) {
        return res.status(401).json({ message: "Unauthorized - invalid API key" });
      }

      const bulkSchema = z.array(insertCollectionSchema);
      const validationResult = bulkSchema.safeParse(req.body);

      if (!validationResult.success) {
        return res.status(400).json({
          message: "Invalid collection data",
          errors: validationResult.error.errors,
        });
      }

      const collections = await storage.replaceCollections(validationResult.data);
      
      return res.json({
        success: true,
        count: collections.length,
        message: `Successfully uploaded ${collections.length} collections`,
      });
    } catch (error) {
      console.error("Bulk upload error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get collections with optional filters
  app.get("/api/collections", async (req, res) => {
    try {
      const { region, localAuthority, status } = req.query;

      const filters: {
        region?: string;
        localAuthority?: string;
        status?: string;
      } = {};

      if (region && typeof region === "string") {
        const value = region.trim();
        if (value && value.toLowerCase() !== "all") {
          filters.region = value;
        }
      }

      if (localAuthority && typeof localAuthority === "string") {
        const value = localAuthority.trim();
        if (value && value.toLowerCase() !== "all") {
          filters.localAuthority = value;
        }
      }

      if (status && typeof status === "string") {
        const value = status.trim();
        if (value && value.toLowerCase() !== "all") {
          filters.status = value;
        }
      }

      const collections = await storage.listCollections(filters);
      
      return res.json(collections);
    } catch (error) {
      console.error("List collections error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
