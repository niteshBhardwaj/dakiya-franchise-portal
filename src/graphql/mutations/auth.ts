import { gql } from '@apollo/client'

export const FRANCHISE_MANAGER_LOGIN = gql`
  mutation FranchiseManagerLogin($request: FranchiseManagerLoginInput!) {
    franchiseManagerLogin(request: $request) {
      token
      manager {
        id
        name
        email
        phone
        isActive
        franchiseId
        franchise {
          id
          name
          code
          status
        }
      }
    }
  }
`

export const FRANCHISE_FORGOT_PASSWORD = gql`
  mutation FranchiseForgotPassword($request: FranchiseForgotPasswordInput!) {
    franchiseForgotPassword(request: $request) {
      message
    }
  }
`

export const FRANCHISE_RESET_PASSWORD = gql`
  mutation FranchiseResetPassword($request: FranchiseResetPasswordInput!) {
    franchiseResetPassword(request: $request) {
      message
    }
  }
`

export const FRANCHISE_ME = gql`
  query FranchiseMe {
    franchiseMe {
      id
      name
      email
      phone
      isActive
      franchiseId
      franchise {
        id
        name
        code
        status
      }
      createdAt
      updatedAt
    }
  }
`
