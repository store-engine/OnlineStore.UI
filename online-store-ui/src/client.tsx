// src/client.js
import { ApolloLink,ApolloClient, HttpLink, InMemoryCache, from } from "@apollo/client";
import { onError } from "@apollo/client/link/error";

const errorLink = onError(({ graphQLErrors
  // , networkError, operation, forward 
}) => {
  // console.log(graphQLErrors);
  // console.log(networkError);
  // console.log(operation);
  // console.log(forward);
  if (graphQLErrors)
    {
      // graphQLErrors.forEach(({ message, locations, path }) =>
      graphQLErrors.forEach(({ extensions }) =>
        // console.log(
        //   extensions?.code
        // )
        // errorHandlingLink(extensions?.code)
        console.log(extensions?.code)
        
      );
    }
    
    
  // if (networkError) console.error(`[Network error]: ${networkError}`);
});

// const errorHandlingLink = (code: any) => {
//   // switch (code) {
//   //   case 'AUTH_NOT_AUTHORIZED':
//   //     localStorage.removeItem('token');
//   //     localStorage.removeItem('expiration');
//   //     localStorage.removeItem('user');
//   //     window.location.href = '/login';
//   //     break;
//   //   default:
//   //     break;
//   // }
// }


const authMiddleware = new ApolloLink((operation, forward) => {
//  console.log('authMiddleware');
 
  // add the authorization to the headers
  operation.setContext(({ headers = {} }) => ({
    headers: {
      ...headers,
      authorization: `Bearer ${localStorage.getItem('token') || null}`,
    }
  }));

  return forward(operation);
})

// console.log('==========================');
// console.log(import.meta.env.MODE);
// console.log(import.meta.env.VITE_GATEWAY);

// console.log('==========================');

// const httpLink = new HttpLink({ uri: 'http://localhost:5001/api/auth-service/graphql/' })
const httpLink = new HttpLink({ uri: import.meta.env.VITE_GATEWAY })
// const httpLink = new HttpLink({ uri: 'http://192.168.50.180:5000/gateway/graphql/' })
// const httpLink = new HttpLink({ uri: 'http://localhost:5000/gateway/graphql/' })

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