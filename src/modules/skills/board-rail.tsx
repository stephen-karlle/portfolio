import { CalendarIcon, DriveIcon, GridIcon, InboxIcon, MailIcon, UsersIcon } from "@icons"
import { cn } from "@lib/utils"

const railIcons = [GridIcon, CalendarIcon, InboxIcon, UsersIcon, DriveIcon, MailIcon]

const BoardRail = () => {
  return (
    <div aria-hidden className="relative hidden w-16 flex-shrink-0 border-r border-gray-900 p-2 lg:block">
      {railIcons.map((Icon, index) => {
        const isActive = Icon === DriveIcon
        return (
          <span
            key={index}
            className={cn("flex h-10 w-full items-center justify-center rounded-lg", isActive && "bg-gray-900")}
          >
            <Icon className={cn("h-5 w-5 stroke-2", isActive ? "stroke-gray-200" : "stroke-gray-500")} />
          </span>
        )
      })}
    </div>
  )
}

export default BoardRail
