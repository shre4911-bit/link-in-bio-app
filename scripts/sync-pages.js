import { cp, copyFile, mkdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = process.cwd()
const dist = resolve(root, 'dist')
const assets = resolve(root, 'assets')

await rm(assets, { recursive: true, force: true })
await mkdir(assets, { recursive: true })
await cp(resolve(dist, 'assets'), assets, { recursive: true })
await copyFile(resolve(dist, 'app.html'), resolve(root, 'index.html'))
await copyFile(resolve(dist, 'favicon.svg'), resolve(root, 'favicon.svg'))
