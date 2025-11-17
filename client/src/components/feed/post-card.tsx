import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react";
import ImagePlaceholder from "../common/image-placeholder";
import { Button } from "../ui/button";

export default function PostCard({ data }) {
  return (
    <div className="border rounded-md p-8">
      <div className="grid grid-cols-2 gap-4">
        <ImagePlaceholder />
        <div className="px-4 space-y-8 relative">
          <div className="flex items-end justify-between">
            <h1 className="text-2xl">{data.title}</h1>
            <p>{data.upload}</p>
          </div>
          <p>{data.caption.slice(0, 380)}</p>
          <div className="flex w-full justify-between bottom-0 absolute">
            <div className="space-x-4">
              <Button
                variant="outline"
                size="icon-lg"
                className="hover:text-green-400 transition-colors duration-300 ease-in-out"
              >
                <ThumbsUpIcon />
              </Button>

              <Button
                variant="outline"
                size="icon-lg"
                className="hover:text-red-400 transition-colors duration-300 ease-in-out"
              >
                <ThumbsDownIcon />
              </Button>
            </div>
            <div className="mr-6">
              <Button
                variant="outline"
                size="lg"
                className="hover:text-red-400"
              >
                Unappropriate?
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
