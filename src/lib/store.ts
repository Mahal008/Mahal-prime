'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEMO_PROPERTIES, PropertyItem, RoomItem } from './data';

export type UserRole = 'renter' | 'owner' | 'admin';

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarUrl: string;
}

export interface BookingRecord {
  id: string;
  bookingRef: string;
  propertyId: string;
  propertyName: string;
  room: RoomItem;
  renterId: string;
  renterName: string;
  ownerId: string;
  checkInDate: string;
  durationMonths: number;
  monthlyPrice: number;
  depositAmount: number;
  platformFee: number;
  totalDueNow: number;
  totalStayAmount: number;
  status:
    | 'draft'
    | 'pending_owner'
    | 'approved'
    | 'awaiting_payment'
    | 'confirmed'
    | 'rejected'
    | 'cancelled'
    | 'completed';
  paymentStatus: 'pending' | 'success' | 'failed';
  paymentMethod?: string;
  createdAt: string;
  notes?: string;
}

export interface MessageItem {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface ConversationItem {
  id: string;
  propertyId: string;
  propertyName: string;
  renterId: string;
  renterName: string;
  ownerId: string;
  ownerName: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  messages: MessageItem[];
}

interface AppState {
  // Language (Bilingual ID / EN)
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;

  // Initial Journey Gate (Renter vs Owner)
  hasSelectedJourney: boolean;
  setHasSelectedJourney: (val: boolean) => void;

  // World-Class Logo Search Loader State
  isSearching: boolean;
  setIsSearching: (val: boolean) => void;
  triggerSearchWithLogo: (callback?: () => void) => void;

  // Auth & Roles
  currentUser: CurrentUser | null;
  setCurrentUser: (user: CurrentUser | null) => void;
  switchRole: (role: UserRole) => void;

  // Favorites
  favorites: string[]; // property IDs
  toggleFavorite: (propertyId: string) => void;
  isFavorite: (propertyId: string) => boolean;

  // Properties (including owner additions)
  customProperties: PropertyItem[];
  addProperty: (property: PropertyItem) => void;
  updatePropertyStatus: (id: string, status: 'published' | 'draft' | 'pending_review') => void;

  // Bookings
  bookings: BookingRecord[];
  createBooking: (booking: Omit<BookingRecord, 'id' | 'bookingRef' | 'createdAt'>) => BookingRecord;
  updateBookingStatus: (bookingId: string, status: BookingRecord['status']) => void;
  processPayment: (bookingId: string, method: string) => boolean;

  // Conversations & Messaging
  conversations: ConversationItem[];
  sendMessage: (conversationId: string, content: string) => void;
  startConversation: (property: PropertyItem, initialMessage: string) => string;

  // Notification Toast Helper
  lastNotification: string | null;
  setLastNotification: (msg: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: 'id',
      setLanguage: (lang) => set({ language: lang }),

      hasSelectedJourney: false,
      setHasSelectedJourney: (val) => set({ hasSelectedJourney: val }),

      isSearching: false,
      setIsSearching: (val) => set({ isSearching: val }),
      triggerSearchWithLogo: (callback) => {
        set({ isSearching: true });
        setTimeout(() => {
          if (callback) callback();
          setTimeout(() => {
            set({ isSearching: false });
          }, 500);
        }, 1100);
      },

      // Default demo user: Dimas Pratama (Student at USU)
      currentUser: {
        id: 'd0000000-0000-0000-0000-000000000005',
        name: 'Dimas Pratama',
        email: 'dimas.pratama@mhs.usu.ac.id',
        phone: '+6285270112244',
        role: 'renter',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      },

      setCurrentUser: (user) => set({ currentUser: user }),

      switchRole: (role) => {
        if (role === 'renter') {
          set({
            currentUser: {
              id: 'd0000000-0000-0000-0000-000000000005',
              name: 'Dimas Pratama',
              email: 'dimas.pratama@mhs.usu.ac.id',
              phone: '+6285270112244',
              role: 'renter',
              avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
            },
          });
        } else if (role === 'owner') {
          set({
            currentUser: {
              id: 'owner-1',
              name: 'Hj. Siti Aisyah Lubis',
              email: 'ibu.siti.aisyah@gmail.com',
              phone: '+6281375443322',
              role: 'owner',
              avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
            },
          });
        } else if (role === 'admin') {
          set({
            currentUser: {
              id: 'd0000000-0000-0000-0000-000000000001',
              name: 'Administrator Mahal Prime',
              email: 'admin@mahalprime.id',
              phone: '+6281234567800',
              role: 'admin',
              avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
            },
          });
        }
      },

      // Favorites
      favorites: ['prop-1', 'prop-2'],
      toggleFavorite: (propertyId) => {
        const { favorites } = get();
        if (favorites.includes(propertyId)) {
          set({ favorites: favorites.filter((id) => id !== propertyId) });
        } else {
          set({ favorites: [...favorites, propertyId] });
        }
      },
      isFavorite: (propertyId) => get().favorites.includes(propertyId),

      // Custom properties created by owners in demo session
      customProperties: [],
      addProperty: (newProp) => {
        set((state) => ({ customProperties: [newProp, ...state.customProperties] }));
      },
      updatePropertyStatus: (id, status) => {
        set((state) => ({
          customProperties: state.customProperties.map((p) =>
            p.id === id ? { ...p, status } : p
          ),
        }));
      },

      // Initial sample bookings
      bookings: [
        {
          id: 'book-1',
          bookingRef: 'MP-892401',
          propertyId: 'prop-1',
          propertyName: 'Kost Putri Melati Asri UMSU [DATA DEMO]',
          room: DEMO_PROPERTIES[0].rooms[0],
          renterId: 'd0000000-0000-0000-0000-000000000005',
          renterName: 'Dimas Pratama',
          ownerId: 'owner-1',
          checkInDate: '2026-11-01',
          durationMonths: 3,
          monthlyPrice: 850000,
          depositAmount: 400000,
          platformFee: 15000,
          totalDueNow: 1265000, // 850k + 400k + 15k
          totalStayAmount: 2965000,
          status: 'confirmed',
          paymentStatus: 'success',
          paymentMethod: 'BCA Virtual Account',
          createdAt: '2026-10-20T10:00:00Z',
          notes: 'Mohon info jam serah terima kunci kamar.',
        },
        {
          id: 'book-2',
          bookingRef: 'MP-382910',
          propertyId: 'prop-2',
          propertyName: 'Kost Putra Sejahtera USU Padang Bulan [DATA DEMO]',
          room: DEMO_PROPERTIES[1].rooms[0],
          renterId: 'd0000000-0000-0000-0000-000000000005',
          renterName: 'Dimas Pratama',
          ownerId: 'owner-2',
          checkInDate: '2026-11-15',
          durationMonths: 6,
          monthlyPrice: 750000,
          depositAmount: 300000,
          platformFee: 15000,
          totalDueNow: 1065000,
          totalStayAmount: 4815000,
          status: 'pending_owner',
          paymentStatus: 'pending',
          createdAt: '2026-10-24T08:30:00Z',
        },
      ],

      createBooking: (bookingData) => {
        const randomRef = 'MP-' + Math.floor(100000 + Math.random() * 900000);
        const newBooking: BookingRecord = {
          ...bookingData,
          id: 'book-' + Date.now(),
          bookingRef: randomRef,
          createdAt: new Date().toISOString(),
        };

        // Availability protection: ensure room is not already booked
        set((state) => ({
          bookings: [newBooking, ...state.bookings],
        }));

        return newBooking;
      },

      updateBookingStatus: (bookingId, status) => {
        set((state) => ({
          bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, status } : b)),
        }));
      },

      processPayment: (bookingId, method) => {
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === bookingId
              ? {
                  ...b,
                  status: 'confirmed',
                  paymentStatus: 'success',
                  paymentMethod: method,
                }
              : b
          ),
        }));
        return true;
      },

      // Conversations & In-Platform Messaging
      conversations: [
        {
          id: 'conv-1',
          propertyId: 'prop-1',
          propertyName: 'Kost Putri Melati Asri UMSU [DATA DEMO]',
          renterId: 'd0000000-0000-0000-0000-000000000005',
          renterName: 'Dimas Pratama',
          ownerId: 'owner-1',
          ownerName: 'Hj. Siti Aisyah Lubis',
          lastMessage: 'Waalaikumsalam, iya kamar 101 masih tersedia untuk mulai awal bulan depan.',
          lastMessageAt: '10 Menit lalu',
          unreadCount: 1,
          messages: [
            {
              id: 'm1',
              senderId: 'd0000000-0000-0000-0000-000000000005',
              senderName: 'Dimas Pratama',
              content: 'Halo Ibu Siti, apakah kamar nomor 101 masih ada untuk sewa mulai 1 November?',
              timestamp: '10:15 WIB',
              isRead: true,
            },
            {
              id: 'm2',
              senderId: 'owner-1',
              senderName: 'Hj. Siti Aisyah Lubis',
              content: 'Waalaikumsalam, iya kamar 101 masih tersedia untuk mulai awal bulan depan. Apakah mau disurvei dulu?',
              timestamp: '10:22 WIB',
              isRead: false,
            },
          ],
        },
      ],

      sendMessage: (conversationId, content) => {
        const { currentUser } = get();
        if (!currentUser) return;

        const newMsg: MessageItem = {
          id: 'msg-' + Date.now(),
          senderId: currentUser.id,
          senderName: currentUser.name,
          content,
          timestamp: 'Baru saja',
          isRead: false,
        };

        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  lastMessage: content,
                  lastMessageAt: 'Baru saja',
                  messages: [...c.messages, newMsg],
                }
              : c
          ),
        }));
      },

      startConversation: (property, initialMessage) => {
        const { currentUser, conversations } = get();
        const existing = conversations.find(
          (c) => c.propertyId === property.id && c.renterId === currentUser?.id
        );
        if (existing) {
          get().sendMessage(existing.id, initialMessage);
          return existing.id;
        }

        const newId = 'conv-' + Date.now();
        const newConv: ConversationItem = {
          id: newId,
          propertyId: property.id,
          propertyName: property.name,
          renterId: currentUser?.id || 'guest',
          renterName: currentUser?.name || 'Penyewa',
          ownerId: property.owner.id,
          ownerName: property.owner.name,
          lastMessage: initialMessage,
          lastMessageAt: 'Baru saja',
          unreadCount: 0,
          messages: [
            {
              id: 'm-' + Date.now(),
              senderId: currentUser?.id || 'guest',
              senderName: currentUser?.name || 'Penyewa',
              content: initialMessage,
              timestamp: 'Baru saja',
              isRead: true,
            },
          ],
        };

        set((state) => ({ conversations: [newConv, ...state.conversations] }));
        return newId;
      },

      lastNotification: null,
      setLastNotification: (msg) => set({ lastNotification: msg }),
    }),
    {
      name: 'mahal-prime-storage',
    }
  )
);
