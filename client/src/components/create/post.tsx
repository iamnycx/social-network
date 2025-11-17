import Card from "../card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import ImagePlaceholder from "../common/image-placeholder";

export default function Post() {
  return (
    <Card>
      <h1
        className="text-2xl mb-8
            text-center font-bold"
      >
        Create New Post
      </h1>
      <div className="flex my-8 justify-center">
        <ImagePlaceholder />
      </div>
      <Textarea placeholder="Caption..." className="resize-none" />
      <Button className="w-full mt-4">Post Now</Button>
      <Button variant="outline" className="w-full mt-4">
        Save Draft
      </Button>
    </Card>
  );
}
