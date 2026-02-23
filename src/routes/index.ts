import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { AppDataSource } from '../config/database.pg';
import { getRedisStatus, RedisStatus } from '../config/redis';
import { CourseService } from '../services/course.service';
import { CreateCourseSchema, UpdateCourseSchema, RegisterCourseSchema } from '../types/course';

interface HealthResponse {
  status: 'ok';
  timestamp: string;
  services: {
    postgres: 'connected' | 'disconnected';
    mongo: 'connected' | 'disconnected';
    redis: RedisStatus;
  };
}

export function routes(courseService: CourseService) {
  const router = Router();

  router.get('/health', (_req: Request, res: Response<HealthResponse>) => {
    const response: HealthResponse = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        postgres: AppDataSource.isInitialized ? 'connected' : 'disconnected',
        mongo: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
        redis: getRedisStatus(),
      },
    };

    res.status(200).json(response);
  });

  router.get('/courses', async (_req: Request, res: Response) => {
    try {
      const courses = await courseService.fetchAll()
      res.status(200).json(courses)
    } catch (error) {
      console.log(error)
      res.status(500).json({ error: error as Error })
    }
  })

  router.get('/courses/:id', async (_req: Request, res: Response) => {
    try {
      const { id } = _req.params
      const course = await courseService.fetchById(id as string)
      res.status(200).json(course)
    } catch (error) {
      res.status(500).json({ error: error as Error })
    }
  })

  router.post('/courses', async (_req: Request, res: Response) => {
    try {
      const result = CreateCourseSchema.safeParse(_req.body)
      if (!result.success) {
        return res.status(400).json({ error: result.error })
      }
      const course = await courseService.create(result.data)
      res.status(200).json(course)
    } catch (error) {
      res.status(500).json({ error: error as Error })
    }
  })

  router.put('/courses/:id', async (_req: Request, res: Response) => {
    try {
      const { id } = _req.params
      const result = UpdateCourseSchema.safeParse(_req.body)
      if (!result.success) {
        return res.status(400).json({ error: result.error })
      }
      const course = await courseService.update(id as string, result.data)
      res.status(200).json(course)
    } catch (error) {
      res.status(500).json({ error: error as Error })
    }
  })

  router.post('/courses/:id/register', async (_req: Request, res: Response) => {
    try {
      const { id } = _req.params
      const result = RegisterCourseSchema.safeParse(_req.body)
      if (!result.success) {
        return res.status(400).json({ error: result.error })
      }
      const course = await courseService.registerUser(id as string, result.data)
      res.status(200).json(course)
    } catch (error) {
      res.status(500).json({ error: error as Error })
    }
  })

  return router
}
