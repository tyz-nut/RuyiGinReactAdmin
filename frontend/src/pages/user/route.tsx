import { RouteGuard } from '@/core/auth'
import UserPage from './index'

export default [
  {
    path: '/user',
    element: (
      <RouteGuard permission="user:view">
        <UserPage />
      </RouteGuard>
    ),
  },
]
