import { ChevronIcon, GridIcon, ListIcon } from "@icons"
import { skillFolders } from "@data/skills"

const BoardHeader = ({ fileCount }: { fileCount: number }) => {
  return (
    <div className="flex w-full flex-shrink-0 items-center justify-between p-4 lg:p-6">
      <div className="flex items-center gap-2 text-base font-semibold tracking-tight text-gray-200 lg:gap-4 lg:text-xl">
        My Drive
        <ChevronIcon className="h-4 w-4 -rotate-90 stroke-gray-200 stroke-2 lg:h-5 lg:w-5" />
        Skills
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-500">
        <p><span className="mr-1 font-medium text-gray-200 lg:text-lg">{skillFolders.length}</span>Folders</p>
        <p><span className="mr-1 font-medium text-gray-200 lg:text-lg">{fileCount}</span>Files</p>
        <div aria-hidden className="ml-2 hidden overflow-hidden rounded-lg ring-1 ring-gray-900 lg:flex">
          <span className="bg-gray-900 px-4 py-2">
            <GridIcon className="h-5 w-5 stroke-gray-200 stroke-2" />
          </span>
          <span className="px-4 py-2">
            <ListIcon className="h-5 w-5 stroke-gray-500 stroke-2" />
          </span>
        </div>
      </div>
    </div>
  )
}

export default BoardHeader
