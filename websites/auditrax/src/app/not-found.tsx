import './globals.css';

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="not-found">
          <div>
            <p className="eyebrow">404</p>
            <h1 className="h2">Page not found · Không tìm thấy trang</h1>
            <p>The page you are looking for does not exist.</p>
            <a className="btn btn-primary" href="/en/">AUDITRAX home</a>
          </div>
        </main>
      </body>
    </html>
  );
}
