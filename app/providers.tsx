"use client";

import { ApolloProvider } from "@apollo/client/react"; // Correct import
import { client } from "../lib/apollo";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
