import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { LoggerService } from '../services/logger.service';

/**
 * Middleware to add request-specific information to the
 * request object and headers for consistent logging
 */
@Injectable()
export class RequestContextMiddleware implements NestMiddleware {
  private logger = LoggerService.getLogger('HTTP');

  use(req: Request, res: Response, next: NextFunction) {
    // Add request ID if not present
    if (!req.headers['x-request-id']) {
      const requestId = uuidv4();
      req.headers['x-request-id'] = requestId;
      res.setHeader('x-request-id', requestId);
    }
    
    // Start request timer
    req['startTime'] = Date.now();
    
    // Log the start of the request
    this.logger.debug(`Request started: ${req.method} ${req.url}`, {
      method: req.method,
      url: req.url,
      requestId: req.headers['x-request-id'],
      ip: req.ip,
      userAgent: req.headers['user-agent']
    });

    // Add response hook to log completion
    res.on('finish', () => {
      const duration = Date.now() - req['startTime'];

      if (!res.headersSent) {
        res.setHeader('x-response-time', `${duration}ms`);
      }

      // Log request completion
      this.logger.debug(`Request completed: ${req.method} ${req.url} [${res.statusCode}] ${duration}ms`, {
        method: req.method,
        url: req.url,
        statusCode: res.statusCode,
        duration,
        requestId: req.headers['x-request-id']
      });
    });

    next();
  }
}
