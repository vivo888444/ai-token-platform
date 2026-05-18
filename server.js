const express = require('express');
const axios = require('axios');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.all('/proxy/*', async (req, res) => {
  try {
    const targetUrl = req.params[0];
    
    if (!targetUrl) {
      return res.status(400).json({ error: '缺少目标URL参数' });
    }

    const target = `https://${targetUrl}`;
    const method = req.method.toLowerCase();
    
    const headers = { ...req.headers };
    delete headers.host;
    delete headers['content-length'];

    const config = {
      method,
      url: target,
      headers,
      params: req.query,
      data: req.body,
      timeout: 30000
    };

    const response = await axios(config);

    Object.keys(response.headers).forEach(header => {
      if (!['content-length', 'transfer-encoding', 'connection'].includes(header.toLowerCase())) {
        res.setHeader(header, response.headers[header]);
      }
    });

    res.status(response.status).send(response.data);

  } catch (error) {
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

app.get('/', (req, res) => {
  res.json({
    message: 'API中转站运行中',
    usage: '使用 /proxy/[目标URL] 来转发请求',
    example: 'GET /proxy/api.example.com/data'
  });
});

app.listen(PORT, () => {
  console.log(`API中转站正在运行: http://localhost:${PORT}`);
});
