import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertDailyTaskSchema, insertPurchaseSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get or create default user
  app.get("/api/user", async (req, res) => {
    try {
      let user = await storage.getUser("default-user");
      if (!user) {
        user = await storage.createUser({ name: "Princess" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  // Get daily tasks for today
  app.get("/api/tasks/today", async (req, res) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const tasks = await storage.getDailyTasks("default-user", today);
      
      // Initialize tasks if none exist for today
      if (tasks.length === 0) {
        const taskTypes = ['vegetables', 'brush-morning', 'brush-night', 'learning', 'bedtime', 'hugs'];
        const newTasks = [];
        
        for (const taskType of taskTypes) {
          const task = await storage.createDailyTask({
            userId: "default-user",
            taskType,
            date: today
          });
          newTasks.push(task);
        }
        
        res.json(newTasks);
      } else {
        res.json(tasks);
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to get daily tasks" });
    }
  });

  // Toggle task completion
  app.patch("/api/tasks/:id/toggle", async (req, res) => {
    try {
      const { id } = req.params;
      const tasks = Array.from((storage as any).dailyTasks.values());
      const task = tasks.find(t => t.id === id);
      
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }

      const completed = !task.completed;
      const completedAt = completed ? new Date() : null;
      
      const updatedTask = await storage.updateDailyTask(id, { 
        completed, 
        completedAt 
      });

      if (!updatedTask) {
        return res.status(404).json({ message: "Task not found" });
      }

      // Update user stars if task was completed
      if (completed) {
        const user = await storage.getUser("default-user");
        if (user) {
          const starsToAdd = updatedTask.stars;
          await storage.updateUser("default-user", {
            totalStars: user.totalStars + starsToAdd,
            weeklyStars: user.weeklyStars + starsToAdd,
            allTimeStars: user.allTimeStars + starsToAdd
          });
        }
      } else {
        // Remove stars if task was uncompleted (but keep allTimeStars unchanged)
        const user = await storage.getUser("default-user");
        if (user) {
          const starsToRemove = updatedTask.stars;
          await storage.updateUser("default-user", {
            totalStars: Math.max(0, user.totalStars - starsToRemove),
            weeklyStars: Math.max(0, user.weeklyStars - starsToRemove)
            // allTimeStars never decreases - it's a lifetime accumulation
          });
        }
      }

      res.json(updatedTask);
    } catch (error) {
      res.status(500).json({ message: "Failed to toggle task" });
    }
  });

  // Get all presents
  app.get("/api/presents", async (req, res) => {
    try {
      const presents = await storage.getAllPresents();
      res.json(presents);
    } catch (error) {
      res.status(500).json({ message: "Failed to get presents" });
    }
  });

  // Purchase a present
  app.post("/api/purchase", async (req, res) => {
    try {
      const purchaseData = insertPurchaseSchema.parse(req.body);
      
      // Check if user has enough stars
      const user = await storage.getUser(purchaseData.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.totalStars < purchaseData.starsCost) {
        return res.status(400).json({ message: "Not enough stars" });
      }

      // Create purchase
      const purchase = await storage.createPurchase(purchaseData);

      // Deduct stars from user
      await storage.updateUser(purchaseData.userId, {
        totalStars: user.totalStars - purchaseData.starsCost
      });

      res.json(purchase);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid purchase data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to purchase present" });
    }
  });

  // Reset daily tasks
  app.post("/api/tasks/reset", async (req, res) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      // Get existing tasks for today
      const existingTasks = await storage.getDailyTasks("default-user", today);
      
      // Reset all tasks to incomplete
      for (const task of existingTasks) {
        await storage.updateDailyTask(task.id, {
          completed: false,
          completedAt: null
        });
      }

      // Reset user's daily stars (keep total but reset today's progress)
      const user = await storage.getUser("default-user");
      if (user) {
        // Calculate stars earned today
        const completedTasks = existingTasks.filter(t => t.completed);
        const starsToRemove = completedTasks.reduce((sum, task) => sum + task.stars, 0);
        
        await storage.updateUser("default-user", {
          totalStars: Math.max(0, user.totalStars - starsToRemove),
          weeklyStars: Math.max(0, user.weeklyStars - starsToRemove),
          lastResetDate: today
          // allTimeStars preserved - never reset
        });
      }

      // Get updated tasks
      const resetTasks = await storage.getDailyTasks("default-user", today);
      res.json(resetTasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to reset daily tasks" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
