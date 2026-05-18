/**
 * This is a API server
 */

import express, {
  type Request,
  type Response,
  type NextFunction,
} from 'express'
import cors from 'cors'
import path from 'path'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import axios from 'axios'
import authRoutes from './routes/auth.js'

// for esm mode
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// load env
dotenv.config()

const app: express.Application = express()

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

/**
 * API Routes
 */
app.use('/api/auth', authRoutes)

/**
 * health
 */
app.use(
  '/api/health',
  (req: Request, res: Response, next: NextFunction): void => {
    res.status(200).json({
      success: true,
      message: 'ok',
    })
  },
)

/**
 * API Proxy Route
 */
app.all('/proxy/*', async (req: Request, res: Response) => {
  try {
    const targetPath = req.params[0];
    
    if (!targetPath) {
      return res.status(400).json({ error: '缺少目标URL参数' });
    }

    const target = `https://${targetPath}`;
    const method = req.method.toLowerCase();
    
    const headers: any = { ...req.headers };
    delete headers.host;
    delete headers['content-length'];

    const config: any = {
      method,
      url: target,
      headers,
      params: req.query,
      data: req.body,
      timeout: 30000,
      validateStatus: () => true,
    };

    const response = await axios(config);

    Object.keys(response.headers).forEach(header => {
      if (!['content-length', 'transfer-encoding', 'connection'].includes(header.toLowerCase())) {
        res.setHeader(header, response.headers[header]);
      }
    });

    res.status(response.status).send(response.data);

  } catch (error: any) {
    console.error('代理请求错误:', error.message);
    
    if (error.response) {
      res.status(error.response.status).send(error.response.data);
    } else if (error.request) {
      res.status(503).json({ error: '无法连接到目标服务器' });
    } else {
      res.status(500).json({ error: '代理服务器错误' });
    }
  }
});

/**
 * error handler middleware
 */
app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  res.status(500).json({
    success: false,
    error: 'Server internal error',
  })
})

/**
 * 404 handler
 */
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'API not found',
  })
})

export default app
