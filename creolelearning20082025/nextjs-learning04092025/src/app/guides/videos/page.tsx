import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism'

const VideoPage = () => {
  const videoTagCode = `export function Video() {
  return (
    <video width="320" height="240" controls preload="none">
      <source src="/path/to/video.mp4" type="video/mp4" />
      <track
        src="/path/to/captions.vtt"
        kind="subtitles"
        srcLang="en"
        label="English"
      />
      Your browser does not support the video tag.
    </video>
  )
}`

  const iframeCode = `export default function Page() {
  return (
    <iframe 
      src="https://www.youtube.com/embed/19g66ezsKAg" 
      allowFullScreen 
      width="560"
      height="315"
      title="YouTube Video"
    />
  )
}`

  const suspenseCode = `import { Suspense } from 'react'
import VideoComponent from '../ui/VideoComponent.jsx'
 
export default function Page() {
  return (
    <section>
      <Suspense fallback={<p>Loading video...</p>}>
        <VideoComponent />
      </Suspense>
    </section>
  )
}`

  const vercelBlobCode = `import { Suspense } from 'react'
import { list } from '@vercel/blob'
 
export default function Page() {
  return (
    <Suspense fallback={<p>Loading video...</p>}>
      <VideoComponent fileName="my-video.mp4" />
    </Suspense>
  )
}
 
async function VideoComponent({ fileName }) {
  const { blobs } = await list({ prefix: fileName, limit: 1 })
  const { url } = blobs[0]
 
  return (
    <video controls preload="none" aria-label="Video player">
      <source src={url} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  )
}`

  const vercelBlobCaptions = `async function VideoComponent({ fileName }) {
  const { blobs } = await list({ prefix: fileName, limit: 2 })
  const { url } = blobs[0]
  const { url: captionsUrl } = blobs[1]
 
  return (
    <video controls preload="none" aria-label="Video player">
      <source src={url} type="video/mp4" />
      <track src={captionsUrl} kind="subtitles" srcLang="en" label="English" />
      Your browser does not support the video tag.
    </video>
  )
}`

  return (
    <div className="space-y-8 max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold">🎬 Using & Optimizing Videos in Next.js</h1>
      <p className="text-gray-700">
        Next.js lets you embed videos either by <code>{'<video>'}</code> (for self-hosted files) 
        or <code>{'<iframe>'}</code> (for platforms like YouTube/Vimeo). Below are examples, 
        best practices, and integrations like Vercel Blob.
      </p>

      {/* Video tag */}
      <Card>
        <CardHeader>
          <CardTitle>1. Using the {'<video>'} tag (Self-hosted)</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Use <code>{'<video>'}</code> for full control (autoplay, captions, custom sizing). 
            Remember to include <code>muted</code> + <code>playsInline</code> for autoplay compatibility.
          </p>
          <ScrollArea className="h-64 mt-4">
            <SyntaxHighlighter language="tsx" style={dracula}>
              {videoTagCode}
            </SyntaxHighlighter>
          </ScrollArea>
          <ul className="list-disc pl-6 mt-4 text-gray-700">
            <li><strong>controls</strong>: default play/pause UI</li>
            <li><strong>preload</strong>: none | metadata | auto</li>
            <li><strong>muted</strong>: required for autoplay</li>
            <li><strong>playsInline</strong>: important for iOS Safari</li>
          </ul>
        </CardContent>
      </Card>

      {/* iframe */}
      <Card>
        <CardHeader>
          <CardTitle>2. Using the {'<iframe>'} tag (External platforms)</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Use <code>{'<iframe>'}</code> when embedding hosted videos (YouTube, Vimeo). 
            This is easiest but gives less control.
          </p>
          <ScrollArea className="h-60 mt-4">
            <SyntaxHighlighter language="tsx" style={dracula}>
              {iframeCode}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Suspense */}
      <Card>
        <CardHeader>
          <CardTitle>3. Streaming with React Suspense</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Use <strong>Suspense</strong> so the video loads asynchronously without blocking 
            the page. You can also show a skeleton fallback.
          </p>
          <ScrollArea className="h-60 mt-4">
            <SyntaxHighlighter language="tsx" style={dracula}>
              {suspenseCode}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Vercel Blob */}
      <Card>
        <CardHeader>
          <CardTitle>4. Hosting Videos on Vercel Blob</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            <strong>Vercel Blob</strong> provides cloud storage + CDN. Upload videos in the Vercel dashboard 
            and stream them inside your app:
          </p>
          <ScrollArea className="h-80 mt-4">
            <SyntaxHighlighter language="tsx" style={dracula}>
              {vercelBlobCode}
            </SyntaxHighlighter>
          </ScrollArea>

          <h3 className="font-semibold mt-6">Adding Subtitles</h3>
          <ScrollArea className="h-80 mt-4">
            <SyntaxHighlighter language="tsx" style={dracula}>
              {vercelBlobCaptions}
            </SyntaxHighlighter>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Best practices */}
      <Card>
        <CardHeader>
          <CardTitle>5. Video Best Practices</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li><strong>Fallback content:</strong> Always include text inside {'<video>'} for unsupported browsers.</li>
            <li><strong>Accessibility:</strong> Use captions (<code>{'<track>'}</code>) and default controls.</li>
            <li><strong>Responsive design:</strong> Make players adapt to screen sizes using CSS.</li>
            <li><strong>Performance:</strong> Use preload="none", lazy loading iframes, and CDNs.</li>
            <li><strong>Compression:</strong> Use tools like <code>FFmpeg</code> to reduce file size.</li>
          </ul>
        </CardContent>
      </Card>

      {/* Resources */}
      <Card>
        <CardHeader>
          <CardTitle>📚 Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-1 text-gray-700">
            <li><a href="https://developer.mozilla.org/docs/Web/HTML/Element/video" target="_blank" className="underline">MDN video tag reference</a></li>
            <li><a href="https://ffmpeg.org/" target="_blank" className="underline">FFmpeg for video compression</a></li>
            <li><a href="https://next-video.dev" target="_blank" className="underline">Open source next-video component</a></li>
            <li><a href="https://cloudinary.com/documentation/nextjs_integration" target="_blank" className="underline">Cloudinary + Next.js</a></li>
            <li><a href="https://docs.mux.com/guides/video/nextjs" target="_blank" className="underline">Mux Video API + Next.js</a></li>
            <li><a href="https://imagekit.io/docs/video" target="_blank" className="underline">ImageKit Video Integration</a></li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

export default VideoPage
