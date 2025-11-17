import Info from "./info";
import Posts from "./posts";

export default function Profile() {
  return (
    <div className="flex h-screen items-center">
      <Info />
      <Posts />
    </div>
  );
}
