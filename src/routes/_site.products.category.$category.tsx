import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy category URLs now feed the unified filter UI on /products.
export const Route = createFileRoute("/_site/products/category/$category")({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/products",
      search: { cat: params.category },
      replace: true,
    });
  },
  component: () => null,
});
