// ============================================================================
// Mahal Prime — Database Types
// Generated from Supabase schema for type-safe database operations
// ============================================================================

// ---------------------------------------------------------------------------
// Enums
// ---------------------------------------------------------------------------

export type UserRole = "renter" | "owner" | "admin"
export type Gender = "male" | "female" | "mixed"
export type PropertyType = "kost" | "kontrakan" | "apartemen" | "rumah"
export type PropertyStatus = "draft" | "pending_review" | "active" | "inactive" | "rejected"
export type RoomStatus = "available" | "occupied" | "maintenance"
export type BookingStatus =
  | "pending_payment"
  | "pending_confirmation"
  | "confirmed"
  | "active"
  | "completed"
  | "cancelled"
  | "rejected"
export type PaymentStatus = "pending" | "paid" | "failed" | "expired" | "refunded"
export type PaymentMethod = "bank_transfer" | "e_wallet" | "credit_card" | "virtual_account"
export type RefundStatus = "pending" | "approved" | "rejected" | "processed"
export type ReportStatus = "pending" | "reviewing" | "resolved" | "dismissed"
export type ReportTargetType = "property" | "user" | "review"
export type MessageType = "text" | "image" | "system"
export type NotificationType =
  | "booking_created"
  | "booking_confirmed"
  | "booking_rejected"
  | "booking_cancelled"
  | "payment_received"
  | "payment_reminder"
  | "review_received"
  | "message_received"
  | "property_approved"
  | "property_rejected"
  | "system"

// ---------------------------------------------------------------------------
// Table Row Types
// ---------------------------------------------------------------------------

export interface User {
  id: string
  email: string
  full_name: string
  phone: string | null
  avatar_url: string | null
  role: UserRole
  is_verified: boolean
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface RenterProfile {
  id: string
  user_id: string
  university_id: string | null
  campus_id: string | null
  student_id_number: string | null
  gender: Gender | null
  date_of_birth: string | null
  emergency_contact_name: string | null
  emergency_contact_phone: string | null
  preferences: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

export interface OwnerProfile {
  id: string
  user_id: string
  business_name: string | null
  id_card_number: string | null
  id_card_image_url: string | null
  bank_name: string | null
  bank_account_number: string | null
  bank_account_holder: string | null
  is_verified_owner: boolean
  total_properties: number
  average_rating: number | null
  created_at: string
  updated_at: string
}

export interface University {
  id: string
  name: string
  slug: string
  short_name: string | null
  logo_url: string | null
  website_url: string | null
  city: string
  province: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Campus {
  id: string
  university_id: string
  name: string
  slug: string
  address: string | null
  latitude: number | null
  longitude: number | null
  is_main_campus: boolean
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Property {
  id: string
  owner_id: string
  name: string
  slug: string
  description: string | null
  property_type: PropertyType
  gender_type: Gender
  address: string
  city: string
  district: string
  sub_district: string | null
  postal_code: string | null
  latitude: number | null
  longitude: number | null
  nearest_campus_id: string | null
  distance_to_campus: number | null
  status: PropertyStatus
  is_featured: boolean
  total_rooms: number
  available_rooms: number
  min_price: number | null
  max_price: number | null
  rules: string | null
  average_rating: number | null
  total_reviews: number
  created_at: string
  updated_at: string
}

export interface PropertyImage {
  id: string
  property_id: string
  image_url: string
  alt_text: string | null
  sort_order: number
  is_cover: boolean
  created_at: string
}

export interface Room {
  id: string
  property_id: string
  name: string
  description: string | null
  size_sqm: number | null
  price_monthly: number
  price_quarterly: number | null
  price_yearly: number | null
  deposit_amount: number | null
  status: RoomStatus
  max_occupants: number
  current_occupants: number
  created_at: string
  updated_at: string
}

export interface RoomImage {
  id: string
  room_id: string
  image_url: string
  alt_text: string | null
  sort_order: number
  created_at: string
}

export interface Amenity {
  id: string
  name: string
  icon: string | null
  category: string
  is_active: boolean
  created_at: string
}

export interface PropertyAmenity {
  id: string
  property_id: string
  amenity_id: string
  created_at: string
}

export interface RoomAmenity {
  id: string
  room_id: string
  amenity_id: string
  created_at: string
}

export interface Booking {
  id: string
  booking_code: string
  renter_id: string
  room_id: string
  property_id: string
  check_in_date: string
  check_out_date: string
  duration_months: number
  monthly_price: number
  total_price: number
  deposit_amount: number | null
  status: BookingStatus
  notes: string | null
  cancelled_by: string | null
  cancellation_reason: string | null
  cancelled_at: string | null
  created_at: string
  updated_at: string
}

export interface BookingStatusHistory {
  id: string
  booking_id: string
  from_status: BookingStatus | null
  to_status: BookingStatus
  changed_by: string | null
  notes: string | null
  created_at: string
}

export interface Payment {
  id: string
  booking_id: string
  payment_code: string
  amount: number
  payment_method: PaymentMethod | null
  status: PaymentStatus
  midtrans_transaction_id: string | null
  midtrans_order_id: string | null
  payment_url: string | null
  paid_at: string | null
  expired_at: string | null
  metadata: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

export interface RefundRequest {
  id: string
  payment_id: string
  booking_id: string
  requested_by: string
  amount: number
  reason: string
  status: RefundStatus
  admin_notes: string | null
  processed_by: string | null
  processed_at: string | null
  created_at: string
  updated_at: string
}

export interface Conversation {
  id: string
  property_id: string | null
  created_at: string
  updated_at: string
}

export interface ConversationParticipant {
  id: string
  conversation_id: string
  user_id: string
  last_read_at: string | null
  is_active: boolean
  created_at: string
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  message_type: MessageType
  image_url: string | null
  is_read: boolean
  created_at: string
}

export interface Favorite {
  id: string
  user_id: string
  property_id: string
  created_at: string
}

export interface Review {
  id: string
  booking_id: string
  reviewer_id: string
  property_id: string
  rating: number
  cleanliness_rating: number | null
  comfort_rating: number | null
  location_rating: number | null
  value_rating: number | null
  comment: string | null
  owner_reply: string | null
  owner_replied_at: string | null
  is_visible: boolean
  created_at: string
  updated_at: string
}

export interface Report {
  id: string
  reporter_id: string
  target_type: ReportTargetType
  target_id: string
  reason: string
  description: string | null
  status: ReportStatus
  admin_notes: string | null
  resolved_by: string | null
  resolved_at: string | null
  created_at: string
  updated_at: string
}

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  message: string
  data: Record<string, unknown> | null
  is_read: boolean
  read_at: string | null
  created_at: string
}

export interface AdminAuditLog {
  id: string
  admin_id: string
  action: string
  target_type: string
  target_id: string
  old_values: Record<string, unknown> | null
  new_values: Record<string, unknown> | null
  ip_address: string | null
  created_at: string
}

export interface PlatformSetting {
  id: string
  key: string
  value: Record<string, unknown>
  description: string | null
  updated_by: string | null
  created_at: string
  updated_at: string
}

// ---------------------------------------------------------------------------
// Insert / Update helper types
// ---------------------------------------------------------------------------

export type UserInsert = Omit<User, "created_at" | "updated_at">
export type UserUpdate = Partial<Omit<User, "id" | "created_at">>

export type PropertyInsert = Omit<Property, "id" | "created_at" | "updated_at" | "average_rating" | "total_reviews">
export type PropertyUpdate = Partial<Omit<Property, "id" | "created_at">>

export type RoomInsert = Omit<Room, "id" | "created_at" | "updated_at">
export type RoomUpdate = Partial<Omit<Room, "id" | "created_at">>

export type BookingInsert = Omit<Booking, "id" | "booking_code" | "created_at" | "updated_at">
export type BookingUpdate = Partial<Omit<Booking, "id" | "booking_code" | "created_at">>

export type ReviewInsert = Omit<Review, "id" | "created_at" | "updated_at" | "owner_reply" | "owner_replied_at">
export type ReviewUpdate = Partial<Omit<Review, "id" | "created_at">>

// ---------------------------------------------------------------------------
// Database type (Supabase-compatible)
// ---------------------------------------------------------------------------

export interface Database {
  public: {
    Tables: {
      users: {
        Row: User
        Insert: UserInsert
        Update: UserUpdate
      }
      renter_profiles: {
        Row: RenterProfile
        Insert: Omit<RenterProfile, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<RenterProfile, "id" | "created_at">>
      }
      owner_profiles: {
        Row: OwnerProfile
        Insert: Omit<OwnerProfile, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<OwnerProfile, "id" | "created_at">>
      }
      universities: {
        Row: University
        Insert: Omit<University, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<University, "id" | "created_at">>
      }
      campuses: {
        Row: Campus
        Insert: Omit<Campus, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Campus, "id" | "created_at">>
      }
      properties: {
        Row: Property
        Insert: PropertyInsert
        Update: PropertyUpdate
      }
      property_images: {
        Row: PropertyImage
        Insert: Omit<PropertyImage, "id" | "created_at">
        Update: Partial<Omit<PropertyImage, "id" | "created_at">>
      }
      rooms: {
        Row: Room
        Insert: RoomInsert
        Update: RoomUpdate
      }
      room_images: {
        Row: RoomImage
        Insert: Omit<RoomImage, "id" | "created_at">
        Update: Partial<Omit<RoomImage, "id" | "created_at">>
      }
      amenities: {
        Row: Amenity
        Insert: Omit<Amenity, "id" | "created_at">
        Update: Partial<Omit<Amenity, "id" | "created_at">>
      }
      property_amenities: {
        Row: PropertyAmenity
        Insert: Omit<PropertyAmenity, "id" | "created_at">
        Update: Partial<Omit<PropertyAmenity, "id" | "created_at">>
      }
      room_amenities: {
        Row: RoomAmenity
        Insert: Omit<RoomAmenity, "id" | "created_at">
        Update: Partial<Omit<RoomAmenity, "id" | "created_at">>
      }
      bookings: {
        Row: Booking
        Insert: BookingInsert
        Update: BookingUpdate
      }
      booking_status_history: {
        Row: BookingStatusHistory
        Insert: Omit<BookingStatusHistory, "id" | "created_at">
        Update: Partial<Omit<BookingStatusHistory, "id" | "created_at">>
      }
      payments: {
        Row: Payment
        Insert: Omit<Payment, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Payment, "id" | "created_at">>
      }
      refund_requests: {
        Row: RefundRequest
        Insert: Omit<RefundRequest, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<RefundRequest, "id" | "created_at">>
      }
      conversations: {
        Row: Conversation
        Insert: Omit<Conversation, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Conversation, "id" | "created_at">>
      }
      conversation_participants: {
        Row: ConversationParticipant
        Insert: Omit<ConversationParticipant, "id" | "created_at">
        Update: Partial<Omit<ConversationParticipant, "id" | "created_at">>
      }
      messages: {
        Row: Message
        Insert: Omit<Message, "id" | "created_at">
        Update: Partial<Omit<Message, "id" | "created_at">>
      }
      favorites: {
        Row: Favorite
        Insert: Omit<Favorite, "id" | "created_at">
        Update: Partial<Omit<Favorite, "id" | "created_at">>
      }
      reviews: {
        Row: Review
        Insert: ReviewInsert
        Update: ReviewUpdate
      }
      reports: {
        Row: Report
        Insert: Omit<Report, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<Report, "id" | "created_at">>
      }
      notifications: {
        Row: Notification
        Insert: Omit<Notification, "id" | "created_at">
        Update: Partial<Omit<Notification, "id" | "created_at">>
      }
      admin_audit_logs: {
        Row: AdminAuditLog
        Insert: Omit<AdminAuditLog, "id" | "created_at">
        Update: Partial<Omit<AdminAuditLog, "id" | "created_at">>
      }
      platform_settings: {
        Row: PlatformSetting
        Insert: Omit<PlatformSetting, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<PlatformSetting, "id" | "created_at">>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      user_role: UserRole
      gender: Gender
      property_type: PropertyType
      property_status: PropertyStatus
      room_status: RoomStatus
      booking_status: BookingStatus
      payment_status: PaymentStatus
      payment_method: PaymentMethod
      refund_status: RefundStatus
      report_status: ReportStatus
      report_target_type: ReportTargetType
      message_type: MessageType
      notification_type: NotificationType
    }
  }
}

// ---------------------------------------------------------------------------
// Convenience aliases for common query results with joins
// ---------------------------------------------------------------------------

export type PropertyWithImages = Property & {
  property_images: PropertyImage[]
}

export type PropertyWithDetails = Property & {
  property_images: PropertyImage[]
  rooms: Room[]
  property_amenities: (PropertyAmenity & { amenity: Amenity })[]
  owner: User
  nearest_campus: Campus | null
}

export type RoomWithImages = Room & {
  room_images: RoomImage[]
}

export type RoomWithDetails = Room & {
  room_images: RoomImage[]
  room_amenities: (RoomAmenity & { amenity: Amenity })[]
}

export type BookingWithDetails = Booking & {
  room: Room
  property: Property & { property_images: PropertyImage[] }
  renter: User
  payments: Payment[]
}

export type ConversationWithDetails = Conversation & {
  participants: (ConversationParticipant & { user: User })[]
  messages: Message[]
  property: Property | null
}

export type ReviewWithDetails = Review & {
  reviewer: User
  property: Property
}
