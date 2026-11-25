import Logo from "./Logo";

const rows = [1, 2, 3, 4, 5, 6];
const marked = [1, 3, 0, 2, 1, 3];
const options = ["A", "B", "C", "D"];

/** Decorative answer sheet that shows what a test day looks like. */
export default function SampleSheet() {
  return (
    <figure className="sheet-stack" aria-label="Illustration of a Bismillah Test Series answer sheet">
      <div className="sheet sheet-back" aria-hidden="true" />
      <div className="sheet" aria-hidden="true">
        <div className="sheet-head">
          <Logo size={46} decorative />
          <div>
            <p className="urdu" lang="ur" dir="rtl">
              بسم اللہ ٹیسٹ سیریز
            </p>
            <p className="sheet-title">Objective Answer Sheet</p>
          </div>
        </div>
        <dl className="sheet-fields">
          <div>
            <dt>Name</dt>
            <dd />
          </div>
          <div>
            <dt>Roll No.</dt>
            <dd />
          </div>
          <div>
            <dt>Class</dt>
            <dd />
          </div>
          <div>
            <dt>Subject</dt>
            <dd />
          </div>
        </dl>
        <ul className="bubbles">
          {rows.map((n, r) => (
            <li key={n}>
              <span className="q">{n}.</span>
              {options.map((o, c) => (
                <span
                  key={o}
                  className={marked[r] === c ? "bubble filled" : "bubble"}
                  style={marked[r] === c ? { animationDelay: `${0.5 + r * 0.28}s` } : undefined}
                >
                  {o}
                </span>
              ))}
            </li>
          ))}
        </ul>
        <div className="sheet-sign">
          <span>Marks obtained</span>
          <span>Examiner</span>
        </div>
      </div>
    </figure>
  );
}
