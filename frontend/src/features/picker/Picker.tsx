import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Build } from '../../components/Builds'
import {
  AGES,
  CAMP_FORMAT,
  PROGRAMS,
  areCampsOpen,
  findOffer,
  goalsFor,
  type Camp,
  type Goal,
} from '../../data/offers'

/** Two questions, then one clear first step that carries into registration. */
export function Picker() {
  const [age, setAge] = useState<number | null>(null)
  const [goal, setGoal] = useState<Goal | null>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  const pickAge = (next: number) => {
    setAge(next)
    // The same wish can lead to another camp at another age.
    setGoal((current) => goalsFor(next).find(({ id }) => id === current?.id) ?? null)
  }

  useEffect(() => {
    if (goal) resultRef.current?.scrollIntoView({ block: 'nearest' })
  }, [goal])

  return (
    <div className="picker">
      <div className="picker-panel" id="picker">
        <fieldset>
          <legend>عندك كام سنة؟</legend>
          <div className="ages">
            {AGES.map((value) => (
              <label key={value} className="chip">
                <input type="radio" name="age" checked={age === value} onChange={() => pickAge(value)} />
                <span>{value}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {age !== null && (
          <fieldset className="reveal-in">
            <legend>عايز تبني إيه؟</legend>
            <div className="goals">
              {goalsFor(age).map((option) => (
                <label key={option.id} className="chip">
                  <input
                    type="radio"
                    name="goal"
                    checked={goal?.id === option.id}
                    onChange={() => setGoal(option)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div ref={resultRef} aria-live="polite" className="result-slot">
          {goal && <Result key={`${age}-${goal.id}`} goal={goal} />}
        </div>
      </div>

      <div className={`stage stage-${goal?.build ?? 'robot'}`}>
        <Build id={goal?.build ?? 'robot'} />
      </div>
    </div>
  )
}

function Result({ goal }: { goal: Goal }) {
  const camp = findOffer(goal.campId) as Camp
  const program = PROGRAMS[goal.programId]
  const campsOpen = areCampsOpen()

  return (
    <div className="result reveal-in">
      <h2>طريقك يبدأ من هنا</h2>
      <ol className="path">
        {campsOpen && (
          <li>
            <strong>{camp.name}</strong>
            <span>
              {camp.when} · {CAMP_FORMAT}
            </span>
          </li>
        )}
        <li>
          <strong>{campsOpen ? camp.nextModule : program.name}</strong>
          <span>{program.when}</span>
        </li>
        <li>
          <strong>{goal.destination}</strong>
        </li>
      </ol>
      {goal.note && <p className="result-note">{goal.note}</p>}
      <Link className="button" to={`/register?offer=${campsOpen ? camp.id : program.id}`}>
        {campsOpen ? 'سجّل في الكامب' : 'سجّل في البرنامج'}
      </Link>
      {campsOpen && (
        <Link className="text-link" to={`/register?offer=${program.id}`}>
          أو ادخل البرنامج على طول
        </Link>
      )}
    </div>
  )
}
