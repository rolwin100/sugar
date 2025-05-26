import { useEffect } from "react";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
import { useFetcher, useLoaderData, useSearchParams } from "@remix-run/react";
import {
  Page,
  Layout,
  Button,
  BlockStack,
} from "@shopify/polaris";
import { useAppBridge } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";
import ProductModal from "../components/product-modal";
import type { GraphQLClient } from "node_modules/@shopify/shopify-app-remix/dist/ts/server/clients/types";
import type { AdminOperations } from "node_modules/@shopify/admin-api-client/dist/ts/graphql/types";
import type { GetProductsQuery } from "app/types/admin.generated";
import EmptyStateCard from "../components/empty-card";

const getProducts = async (graphql: GraphQLClient<AdminOperations>, query = "") => {
  const response = await graphql(
    `#graphql
    query getProducts {
        products(first: 10, sortKey: CREATED_AT, query: "${query}") {
          nodes {
            id
            title
            handle
            createdAt
            updatedAt
            media(first: 10, query: "media_type:IMAGE", sortKey: POSITION) {
                nodes {
                  id
                  alt
                  ... on MediaImage {
                    createdAt
                    image {
                      width
                      height
                      url
                    }
                  }
                }
            }
          }
        }
      }
    `,
  )

  const responseJson = await response.json();

  return responseJson
}

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await authenticate.admin(request);
  const url = new URL(request.url);
  const query = url.searchParams.getAll("query");
  console.log("query", query);
  const products = await getProducts(admin.graphql, query[0] || "");
  return products.data as GetProductsQuery;
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { admin } = await authenticate.admin(request);
  const requestType = request.headers.get("content-type");
  // access body
  if (requestType && requestType.includes("application/json")) {
    const { query } = await request.json();
    if (query) {
      const response = await getProducts(admin.graphql, query);
      return response.data;
    }
  }
  return {
    product: { id: "gid://shopify/Product/1234567890" },
    variant: [],
  };
};

export default function Index() {
  const fetcher = useFetcher<typeof action>();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query");
  const { products } = useLoaderData<typeof loader>();
  const shopify = useAppBridge();
  const isLoading =
    ["loading", "submitting"].includes(fetcher.state) &&
    fetcher.formMethod === "POST";
  const productId = fetcher.data?.product?.id.replace(
    "gid://shopify/Product/",
    "",
  );

  useEffect(() => {
    if (productId) {
      shopify.toast.show("Product created");
    }
  }, [productId, shopify]);
  const fetchProducts = (query: string) => setSearchParams({ query });

  const handleModalOpen = () => {
    shopify.modal.show("product-modal");
  };

  return (
    <Page
      title="Sugar Daddy - Bundle Products"
      primaryAction={
        <Button loading={isLoading} onClick={handleModalOpen} size="large" variant="primary">
          Create Bundle
        </Button>
      }
    >
      <BlockStack gap="500">
        <Layout>
          <Layout.Section>
            <EmptyStateCard
              onAction={() => handleModalOpen()}
            />
          </Layout.Section>
          {products?.nodes && <ProductModal
            productsData={products.nodes as any[]}
            fetchProducts={fetchProducts}
            query={query}
          />}
        </Layout>
      </BlockStack>
    </Page>
  );
}
