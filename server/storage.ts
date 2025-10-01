import { type User, type InsertUser, type Collection, type InsertCollection } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Collection methods
  replaceCollections(collections: InsertCollection[]): Promise<Collection[]>;
  listCollections(filters?: {
    region?: string;
    localAuthority?: string;
    status?: string;
  }): Promise<Collection[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private collections: Map<string, Collection>;

  constructor() {
    this.users = new Map();
    this.collections = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async replaceCollections(insertCollections: InsertCollection[]): Promise<Collection[]> {
    // Clear existing collections first
    this.collections.clear();
    
    // Insert new collections
    const collections: Collection[] = [];
    for (const insertCollection of insertCollections) {
      const id = randomUUID();
      const collection: Collection = { ...insertCollection, id };
      this.collections.set(id, collection);
      collections.push(collection);
    }
    return collections;
  }

  async listCollections(filters?: {
    region?: string;
    localAuthority?: string;
    status?: string;
  }): Promise<Collection[]> {
    let collections = Array.from(this.collections.values());
    
    if (filters?.region) {
      collections = collections.filter(c => c.region === filters.region);
    }
    
    if (filters?.localAuthority) {
      collections = collections.filter(c => c.localAuthority === filters.localAuthority);
    }
    
    if (filters?.status) {
      collections = collections.filter(c => c.status === filters.status);
    }
    
    return collections;
  }
}

export const storage = new MemStorage();
