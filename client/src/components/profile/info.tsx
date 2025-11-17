import Card from "../card";

export default function Info() {
  return (
    <Card className="w-fit fixed ">
      <h1 className="text-2xl font-bold text-center">Profile</h1>
      <h2>
        <span>Name: </span>
        <span>Bruce Wayne</span>
      </h2>
      <h2>
        <span>DOB: </span>
        <span>Bruce Wayne</span>
      </h2>
      <h2>
        <span>Password: </span>
        <span>*******</span>
      </h2>
    </Card>
  );
}
