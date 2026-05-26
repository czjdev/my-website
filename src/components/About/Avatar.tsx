interface AvatarProps {
  initial: string;
  image?: string;
}

export function Avatar({ initial, image }: AvatarProps) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-square w-full max-w-[280px] overflow-hidden rounded-2xl shadow-lg"
    >
      {image ? (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative h-full w-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-indigo-600">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative flex h-full items-center justify-center">
            <span className="text-8xl font-bold tracking-tight text-white drop-shadow">
              {initial}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
