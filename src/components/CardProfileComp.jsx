import { Card } from "flowbite-react";

export default function CardProfileComp({ item }) {
  return (
    <Card className="max-w-sm mx-auto ">
      <div className="flex flex-col items-center pb-10">
        <img
          alt="Bonnie image"
          height="96"
          src={item.avatar}
          width="96"
          className="mb-3 rounded-full shadow-lg"
        />
        <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">
            {item.name}
        </h5>
        <span className="text-sm text-gray-500 dark:text-gray-400">
            {item.email}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
            {item.role}
        </span>
      </div>
    </Card>
  );
}
