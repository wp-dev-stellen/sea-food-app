import { useEffect } from "react";
import { useFetcher } from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }) => {
  await authenticate.admin(request);

  return null;
};

export const action = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const color = ["Red", "Orange", "Yellow", "Green"][
    Math.floor(Math.random() * 4)
  ];
  const response = await admin.graphql(
    `#graphql
      mutation populateProduct($product: ProductCreateInput!) {
        productCreate(product: $product) {
          product {
            id
            title
            handle
            status
            variants(first: 10) {
              edges {
                node {
                  id
                  price
                  barcode
                  createdAt
                }
              }
            }
          }
        }
      }`,
    {
      variables: {
        product: {
          title: `${color} Snowboard`,
        },
      },
    },
  );
  const responseJson = await response.json();
  const product = responseJson.data.productCreate.product;
  const variantId = product.variants.edges[0].node.id;
  const variantResponse = await admin.graphql(
    `#graphql
    mutation shopifyReactRouterTemplateUpdateVariant($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
      productVariantsBulkUpdate(productId: $productId, variants: $variants) {
        productVariants {
          id
          price
          barcode
          createdAt
        }
      }
    }`,
    {
      variables: {
        productId: product.id,
        variants: [{ id: variantId, price: "100.00" }],
      },
    },
  );
  const variantResponseJson = await variantResponse.json();

  return {
    product: responseJson.data.productCreate.product,
    variant: variantResponseJson.data.productVariantsBulkUpdate.productVariants,
  };
};

export default function Index() {
  const fetcher = useFetcher();
  const shopify = useAppBridge();
  const isLoading =
    ["loading", "submitting"].includes(fetcher.state) &&
    fetcher.formMethod === "POST";

  useEffect(() => {
    if (fetcher.data?.product?.id) {
      shopify.toast.show("Product created");
    }
  }, [fetcher.data?.product?.id, shopify]);
  const generateProduct = () => fetcher.submit({}, { method: "POST" });

  return (
    <div>
      <style>{`* { margin: 0; padding: 0; box-sizing: border-box; }
      .sf-body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; padding: 12px 0; }
      .sf-header { background: #008060; color: white; padding: 20px; border-radius: 6px; }
      .sf-container { max-width: 1200px; margin: 12px auto; padding: 12px; }
      .sf-card { background: white; border-radius: 8px; padding: 20px; margin: 12px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.08); }
      .sf-nav { display: flex; gap: 10px; flex-wrap: wrap; }
      .sf-nav a { padding: 10px 20px; background: #008060; color: white; text-decoration: none; border-radius: 4px; }
      .sf-nav a:hover { background: #006e52; }
      .sf-status { padding: 10px; border-radius: 4px; margin: 10px 0; }
      .sf-success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
      h1 { margin-bottom: 8px; font-size: 20px; }
      h2 { margin: 12px 0 8px 0; color: #333; }
      `}</style>

      <div className="sf-body">
        <div className="sf-header">
          <h1>🛍️ Seafood-B2B-App - Test Server</h1>
        </div>

        <div className="sf-container">
          <div className="sf-card">
            <div className="sf-status sf-success">✅ Server is running on port 3010</div>
          
          </div>

          <div className="sf-card">
            <h2>Navigation</h2>
            <div className="sf-nav">
              <a href="#">Dashboard</a>
              <a href="#">Loyalty Program</a>
              <a href="#">Net Terms</a>
              <a href="#">Subscriptions</a>
              <a href="#">Customer Groups</a>
              <a href="#">Sales Management</a>
            </div>
          </div>

          <div className="sf-card">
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
      </div>
    </div>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
