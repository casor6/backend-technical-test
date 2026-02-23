import express, { Application } from 'express';
import { routes } from './routes';
import { errorHandler } from './middlewares/errorHandler';
import { CourseService } from './services/course.service';

export function initApp(courseService: CourseService) {
    const app: Application = express();

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.use('/', routes(courseService));

    app.use(errorHandler);

    return app
}

// export default app;
