import { ApolloLink,ApolloClient, HttpLink, InMemoryCache, from } from "@apollo/client";
import { onError } from "@apollo/client/link/error";

const errorLink = onError(({ graphQLErrors
}) => {
  if (graphQLErrors)
    {
      graphQLErrors.forEach(({ extensions }) =>
        console.log(extensions?.code)
        
      );
    }
});

const authMiddleware = new ApolloLink((operation, forward) => {
 
  // add the authorization to the headers
  operation.setContext(({ headers = {} }) => ({
    headers: {
      ...headers,
      authorization: `Bearer ${localStorage.getItem('token') || null}`,
    }
  }));

  return forward(operation);
})

const httpLink = new HttpLink({ uri: import.meta.env.VITE_GATEWAY })

const client = new ApolloClient({
  // uri: 'http://localhost:5001/api/auth-service/graphql/',
  // uri: 'http://localhost:5000/gateway/graphql/',
  link: from([
    errorLink, 
    authMiddleware,
    httpLink]),
  cache: new InMemoryCache(),
});

export default client;