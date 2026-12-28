export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 dark:bg-zinc-950">
      <section className="flex w-full max-w-md flex-col items-center rounded-3xl border border-zinc-200/80 bg-white px-8 py-14 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div
          aria-hidden="true"
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-zinc-900 text-3xl font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          윤
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          윤준석
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          안녕하세요 바이브코딩 과목을 수강 중인 대학생입니다.
        </p>
      </section>
    </main>
  );
}
