// components/footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-zinc-400 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Jobmatchr. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="hover:text-white transition" href="#">
              Privacy
            </a>
            <a className="hover:text-white transition" href="#">
              Terms
            </a>
            <a className="hover:text-white transition" href="#">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
