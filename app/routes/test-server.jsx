import { useEffect, useState } from "react";

export default function TestServer() {
  const [port, setPort] = useState("unknown");
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const p = window.location.port || (window.location.protocol === "http:" ? "80" : "443");
      setPort(p);
      setPathname(window.location.pathname);
    }
  }, []);

  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <title>Shopify App - Test Server</title>
        <style>{`* { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .header { background: #008060; color: white; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .card { background: white; border-radius: 8px; padding: 20px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .nav { display: flex; gap: 10px; flex-wrap: wrap; }
        .nav a { padding: 10px 20px; background: #008060; color: white; text-decoration: none; border-radius: 4px; }
        .nav a:hover { background: #006e52; }
        .status { padding: 10px; border-radius: 4px; margin: 10px 0; }
        .success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
        h1 { margin-bottom: 20px; }
        h2 { margin: 20px 0 10px 0; color: #333; }
        `}</style>
      </head>
      <body>
        <div className="header">
          <h1>🛍️ Seafood-B2B-App - Test Server</h1>
        </div>
        <div className="container">
          <div className="card">
            <div className="status success">✅ Server is running on port {port}</div>
            <p>Current route: {pathname}</p>
          </div>

          <div className="card">
            <h2>Navigation</h2>
            <div className="nav">
              <a href="/app">Dashboard</a>
              <a href="/app/loyalty">Loyalty Program</a>
              <a href="/app/net-terms">Net Terms</a>
              <a href="/app/subscriptions">Subscriptions</a>
              <a href="/app/customer-groups">Customer Groups</a>
              <a href="/app/sales">Sales Management</a>
            </div>
          </div>

          <div className="card">
            <h2>App Features</h2>
            <ul>
              <li>✅ Loyalty Program Management</li>
              <li>✅ Net Terms Configuration</li>
              <li>✅ Subscription Management</li>
              <li>✅ Customer Group Management</li>
              <li>✅ Sales Tracking</li>
            </ul>
          </div>
        </div>
      </body>
    </html>
  );
}
