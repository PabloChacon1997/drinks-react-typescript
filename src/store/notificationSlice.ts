import type { StateCreator } from "zustand"


type Notification = {
  text: string
  error: boolean
  show: boolean
}

export type NotificationSliceType = {
  notification: Notification
  showNotification: (payload: Pick<Notification, 'text'|'error'>) => void
  handleNotification: () => void
}

export const createNotificationSlice: StateCreator<NotificationSliceType> = (set, get) => ({
  notification: {
    text: '',
    error: false,
    show: false,
  },
  showNotification: (payload) => {
    set({
      notification: {
        text: payload.text,
        error: payload.error,
        show: true
      }
    })
    setTimeout(() => {
      get().handleNotification()
    }, 5000);
  },
  handleNotification: () => {
    set({
      notification: {
        text: '',
        error: false,
        show: false
      }
    })
  },
})