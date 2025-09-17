import { type User, type InsertUser, type DailyTask, type InsertDailyTask, type Present, type Purchase, type InsertPurchase } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByName(name: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  // Daily task methods
  getDailyTasks(userId: string, date: string): Promise<DailyTask[]>;
  createDailyTask(task: InsertDailyTask): Promise<DailyTask>;
  updateDailyTask(id: string, updates: Partial<DailyTask>): Promise<DailyTask | undefined>;
  
  // Present methods
  getAllPresents(): Promise<Present[]>;
  
  // Purchase methods
  createPurchase(purchase: InsertPurchase): Promise<Purchase>;
  getUserPurchases(userId: string): Promise<Purchase[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private dailyTasks: Map<string, DailyTask>;
  private presents: Map<string, Present>;
  private purchases: Map<string, Purchase>;

  constructor() {
    this.users = new Map();
    this.dailyTasks = new Map();
    this.presents = new Map();
    this.purchases = new Map();
    
    // Initialize default presents
    this.initializePresents();
    
    // Create default user
    this.createDefaultUser();
  }

  private async initializePresents() {
    const defaultPresents: Present[] = [
      {
        id: randomUUID(),
        name: "Toy",
        emoji: "🧸",
        cost: 10,
        description: "A special toy just for you!"
      },
      {
        id: randomUUID(),
        name: "Book",
        emoji: "📚",
        cost: 8,
        description: "A wonderful story book to read!"
      },
      {
        id: randomUUID(),
        name: "Ice Cream",
        emoji: "🍦",
        cost: 5,
        description: "Delicious ice cream treat!"
      },
      {
        id: randomUUID(),
        name: "Art Supplies",
        emoji: "🎨",
        cost: 12,
        description: "Magical crayons and sparkly paper!"
      },
      {
        id: randomUUID(),
        name: "Extra TV Time",
        emoji: "📺",
        cost: 6,
        description: "30 extra minutes of your favorite shows!"
      },
      {
        id: randomUUID(),
        name: "Princess Outing",
        emoji: "👑",
        cost: 20,
        description: "A royal adventure somewhere special!"
      }
    ];

    defaultPresents.forEach(present => {
      this.presents.set(present.id, present);
    });
  }

  private async createDefaultUser() {
    const defaultUser: User = {
      id: "default-user",
      name: "Princess",
      totalStars: 0,
      weeklyStars: 0,
      allTimeStars: 0,
      lastResetDate: new Date().toISOString().split('T')[0]
    };
    this.users.set(defaultUser.id, defaultUser);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByName(name: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.name === name);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      totalStars: 0,
      weeklyStars: 0,
      allTimeStars: 0,
      lastResetDate: new Date().toISOString().split('T')[0]
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getDailyTasks(userId: string, date: string): Promise<DailyTask[]> {
    return Array.from(this.dailyTasks.values()).filter(
      task => task.userId === userId && task.date === date
    );
  }

  async createDailyTask(insertTask: InsertDailyTask): Promise<DailyTask> {
    const id = randomUUID();
    const task: DailyTask = {
      ...insertTask,
      id,
      completed: false,
      completedAt: null,
      stars: insertTask.taskType === 'hugs' ? 2 : 1
    };
    this.dailyTasks.set(id, task);
    return task;
  }

  async updateDailyTask(id: string, updates: Partial<DailyTask>): Promise<DailyTask | undefined> {
    const task = this.dailyTasks.get(id);
    if (!task) return undefined;
    
    const updatedTask = { ...task, ...updates };
    this.dailyTasks.set(id, updatedTask);
    return updatedTask;
  }

  async getAllPresents(): Promise<Present[]> {
    return Array.from(this.presents.values());
  }

  async createPurchase(insertPurchase: InsertPurchase): Promise<Purchase> {
    const id = randomUUID();
    const purchase: Purchase = {
      ...insertPurchase,
      id,
      purchasedAt: new Date()
    };
    this.purchases.set(id, purchase);
    return purchase;
  }

  async getUserPurchases(userId: string): Promise<Purchase[]> {
    return Array.from(this.purchases.values()).filter(
      purchase => purchase.userId === userId
    );
  }
}

export const storage = new MemStorage();
