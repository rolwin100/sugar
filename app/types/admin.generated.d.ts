/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable eslint-comments/no-unlimited-disable */
/* eslint-disable */
import type * as AdminTypes from './admin.types';

export type GetProductsQueryVariables = AdminTypes.Exact<{ [key: string]: never; }>;


export type GetProductsQuery = { products: { nodes: Array<(
      Pick<AdminTypes.Product, 'id' | 'title' | 'handle' | 'createdAt' | 'updatedAt'>
      & { media: { nodes: Array<Pick<AdminTypes.ExternalVideo, 'id' | 'alt'> | (
          Pick<AdminTypes.MediaImage, 'createdAt' | 'id' | 'alt'>
          & { image?: AdminTypes.Maybe<Pick<AdminTypes.Image, 'width' | 'height' | 'url'>> }
        ) | Pick<AdminTypes.Model3d, 'id' | 'alt'> | Pick<AdminTypes.Video, 'id' | 'alt'>> } }
    )> } };

interface GeneratedQueryTypes {
  "#graphql\n    query getProducts {\n        products(first: 10, sortKey: CREATED_AT, query: \"#REQUIRED_VAR=query\") {\n          nodes {\n            id\n            title\n            handle\n            createdAt\n            updatedAt\n            media(first: 10, query: \"media_type:IMAGE\", sortKey: POSITION) {\n                nodes {\n                  id\n                  alt\n                  ... on MediaImage {\n                    createdAt\n                    image {\n                      width\n                      height\n                      url\n                    }\n                  }\n                }\n            }\n          }\n        }\n      }\n    ": {return: GetProductsQuery, variables: GetProductsQueryVariables},
}

interface GeneratedMutationTypes {
}
declare module '@shopify/admin-api-client' {
  type InputMaybe<T> = AdminTypes.InputMaybe<T>;
  interface AdminQueries extends GeneratedQueryTypes {}
  interface AdminMutations extends GeneratedMutationTypes {}
}
