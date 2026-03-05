import { gql } from '@apollo/client'

export const CREATE_TRANSIT_BAG = gql`
  mutation CreateTransitBag($request: CreateTransitBagInput!) {
    createTransitBag(request: $request) {
      id
      barcode
      status
      parcelCount
      createdAt
    }
  }
`

export const BAG_SCAN_IN = gql`
  mutation BagScanIn($request: BagScanInput!) {
    bagScanIn(request: $request) {
      message
      parcelCount
    }
  }
`

export const BAG_SCAN_OUT = gql`
  mutation BagScanOut($request: BagScanInput!) {
    bagScanOut(request: $request) {
      message
      remaining
    }
  }
`

export const SEAL_TRANSIT_BAG = gql`
  mutation SealTransitBag($request: IdInput!) {
    sealTransitBag(request: $request) {
      message
      parcelCount
    }
  }
`

export const DISPATCH_TRANSIT_BAG = gql`
  mutation DispatchTransitBag($request: BagIdInput!) {
    dispatchTransitBag(request: $request) {
      message
      parcelCount
    }
  }
`

export const RECEIVE_TRANSIT_BAG = gql`
  mutation ReceiveTransitBag($request: IdInput!) {
    receiveTransitBag(request: $request) {
      message
      parcelCount
    }
  }
`
