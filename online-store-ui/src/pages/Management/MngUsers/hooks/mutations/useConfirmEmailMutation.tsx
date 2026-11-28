import { gql } from "@apollo/client";

const useConfirmEmailMutation = gql`
  mutation ConfirmEmail($email: String!, $confirmationToken: String!) {
    confirmEmail(request: { email: $email, confirmationToken: $confirmationToken}) {
        isConfirmed
    }
  }
`;

export default useConfirmEmailMutation;