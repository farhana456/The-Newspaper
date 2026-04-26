const text = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit hic totam quae cumque quidem distinctio iusto provident omnis consectetur. "

function LatestNews() {
  return (
    <div className="flex items-center gap-5 bg-base-200 p-2 overflow-hidden">
      <p className="text-sm text-base-100 bg-secondary py-2 px-3 whitespace-nowrap">
        Latest
      </p>
      <div className="overflow-hidden w-full">
        <div className="marquee-track">
          {/* একই টেক্সট অনেকবার repeat করো */}
          {Array(10).fill(text).map((t, i) => (
            <span key={i} className="font-bold pr-16 whitespace-nowrap">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LatestNews