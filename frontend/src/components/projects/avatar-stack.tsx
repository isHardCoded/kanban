import Image from "next/image"

interface AvatarStackProps {
  users: User[]
}

export function AvatarStack({ users }: AvatarStackProps) {
  return <div className="flex -space-x-2">
          {users.map((user) => (
            <Image className="rounded-full border-2 border-white" key={user.id} src={user.avatarUrl} alt="Avatar" width={32} height={32} />
          ))}
        </div>
}