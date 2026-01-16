import { kv } from "@vercel/kv";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "links.json");

interface LinkData {
  [code: string]: string;
}

// 确保数据目录存在
function ensureDataDir() {
  const dataDir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// 从文件读取数据
function readFromFile(): LinkData {
  ensureDataDir();
  if (fs.existsSync(DATA_FILE)) {
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(data);
  }
  return {};
}

// 写入文件
function writeToFile(data: LinkData) {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// 生成短码
function generateCode(length = 6): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// 检查是否在Vercel环境
function isVercelEnv(): boolean {
  return !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

// 保存链接
export async function saveLink(url: string): Promise<string> {
  const code = generateCode();

  if (isVercelEnv()) {
    // 使用Vercel KV
    await kv.set(`link:${code}`, url);
  } else {
    // 使用本地文件存储
    const data = readFromFile();
    data[code] = url;
    writeToFile(data);
  }

  return code;
}

// 获取链接
export async function getLink(code: string): Promise<string | null> {
  if (isVercelEnv()) {
    return await kv.get<string>(`link:${code}`);
  } else {
    const data = readFromFile();
    return data[code] || null;
  }
}

// 生成完整短链接URL
export function getShortUrl(code: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://adog.space";
  return `${baseUrl}/${code}`;
}
