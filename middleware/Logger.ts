import type { Request, Response, NextFunction } from 'express';

const logger = (req: Request, res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString();
  // \x1b[36m makes the method cyan, \x1b[0m resets the color
  console.log(`[${timestamp}] \x1b[36m${req.method}\x1b[0m request to ${req.url}`);

  next();
};

export default logger;
