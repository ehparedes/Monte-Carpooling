export * from "./generated/api";

// Re-exported individually (not `export *`) because a few names in
// ./generated/types collide with zod schemas of the same name in
// ./generated/api (CreateBookingBody, CreateRatingBody, CreateTripBody,
// GetCurrentAuthUserResponse, SendChatMessageBody, UpdateTripStatusBody).
// Those are intentionally left out here; call sites use the zod schema.
export type {
  AdminUser,
  AdminUserListResponse,
  AuthUser,
  Booking,
  BookingListResponse,
  ChatMessage,
  ChatMessageListResponse,
  ErrorResponse,
  ExchangeMobileAuthorizationCodeBody,
  ExchangeMobileAuthorizationCodeResponse,
  HealthStatus,
  LogoutMobileSessionResponse,
  Rating,
  SearchTripsParams,
  SuccessResponse,
  Trip,
  TripDetail,
  TripListResponse,
  UpdateProfileBody,
  UploadUrlRequest,
  UploadUrlResponse,
  UserProfile,
} from "./generated/types";
export {
  BookingStatus,
  TripStatus,
  UpdateTripStatusBodyStatus,
} from "./generated/types";
