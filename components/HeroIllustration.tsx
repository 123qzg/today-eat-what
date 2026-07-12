export function HeroIllustration() {
  return (
    <svg viewBox="0 0 640 240" fill="none" className="mx-auto w-full text-current" aria-hidden="true">
      <g
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* counter line */}
        <path d="M34 207 C166 203 372 212 606 206" />

        {/* wok */}
        <path d="M105 142 C103 186, 167 205, 261 204 C354 203, 419 184, 417 141" />
        <path d="M105 142 C95 134, 92 124, 97 115" />
        <path d="M417 141 C429 132, 432 122, 426 114" />
        <path d="M158 203 L144 211" />
        <path d="M362 203 L375 211" />

        {/* veggies in the wok */}
        <path d="M188 157 C182 149, 190 139, 200 141 C206 133, 218 135, 220 145 C230 145, 232 157, 222 161 C220 169, 206 169, 202 161 C194 165, 186 163, 188 157 Z" />
        <path d="M252 175 C247 168, 253 159, 262 160 C264 151, 278 151, 281 160 C290 158, 296 168, 289 174 C293 182, 283 189, 275 184 C267 191, 254 187, 252 175 Z" />
        <path d="M310 151 C304 143, 316 135, 326 141 C336 137, 344 147, 336 155 C340 163, 328 169, 320 163 C310 167, 302 159, 310 151 Z" />

        {/* steam */}
        <path d="M190 114 C178 93, 206 82, 194 60 C188 48, 199 39, 197 27" />
        <path d="M263 114 C251 91, 279 80, 267 57 C261 45, 272 35, 270 23" />
        <path d="M336 114 C324 92, 352 80, 340 58 C334 46, 345 36, 343 24" />

        {/* chopsticks resting on the wok rim */}
        <path d="M352 133 L452 92" />
        <path d="M362 142 L462 102" />

        {/* bowl of rice */}
        <path d="M478 184 C476 201, 500 210, 524 210 C548 209, 570 200, 568 183" />
        <path d="M478 184 C492 177, 552 177, 568 183" />
        <path d="M494 169 C500 154, 546 154, 552 169 C546 180, 500 180, 494 169 Z" />
        <path d="M510 161 L512 166 M524 157 L525 164 M536 161 L537 166" />

        {/* chopsticks in the bowl */}
        <path d="M515 149 L536 104" />
        <path d="M525 152 L546 108" />

        {/* small garnish marks */}
        <path d="M65 182c8-6 16-6 23 0M70 190c6-4 13-4 19 0M590 145l6-6M599 151l8-2M591 158l5 6" />
      </g>
    </svg>
  );
}
