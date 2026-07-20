import { useTheme } from "../hooks/useTheme";
import HookSection from "./HookSection";
import CounterDemo from "./demos/CounterDemo";
import TitleDemo from "./demos/TitleDemo";
import FocusDemo from "./demos/FocusDemo";
import MemoDemo from "./demos/MemoDemo";
import CallbackDemo from "./demos/CallbackDemo";
import ReducerDemo from "./demos/ReducerDemo";

function HooksGuide() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="hooks-guide">
      <HookSection
        id="usestate"
        name="useState"
        signature="const [value, setValue] = useState(initialValue)"
        description="Adds a piece of state to a component. Calling the setter schedules a re-render with the new value."
        usage="form inputs, toggles, counters, modal open/closed flags — any value that changes and should update the UI."
      >
        <CounterDemo />
      </HookSection>

      <HookSection
        id="useeffect"
        name="useEffect"
        signature="useEffect(() => { ... ; return cleanup }, [deps])"
        description="Runs a side effect after render, and re-runs it whenever the dependencies change. The returned function cleans up before the next run or on unmount."
        usage="fetching data, subscribing to events, syncing with the DOM or browser APIs (like document.title below), timers."
      >
        <TitleDemo />
      </HookSection>

      <HookSection
        id="usecontext"
        name="useContext"
        signature="const value = useContext(SomeContext)"
        description="Reads a value from the nearest matching Provider above it in the tree, without it being passed down as a prop."
        usage="theming, authentication/user data, language settings — anything many components need but shouldn't be prop-drilled."
      >
        <div className="demo">
          <button className="btn btn--primary" onClick={toggleTheme}>
            Toggle theme
          </button>
          <span className="demo__hint">
            This button reads and calls <code>toggleTheme</code> straight from{" "}
            <code>ThemeContext</code>. Current value: <strong>{theme}</strong>
          </span>
        </div>
      </HookSection>

      <HookSection
        id="useref"
        name="useRef"
        signature="const ref = useRef(initialValue)"
        description="Holds a mutable value that persists across renders. Changing .current does not trigger a re-render, which makes it different from useState."
        usage="focusing an input, reading DOM node size/position, storing a previous value or a timer ID."
      >
        <FocusDemo />
      </HookSection>

      <HookSection
        id="usememo"
        name="useMemo"
        signature="const value = useMemo(() => computeValue(a, b), [a, b])"
        description="Caches the result of an expensive calculation and only recomputes it when its dependencies change."
        usage="filtering/sorting large lists, expensive derived data, avoiding recalculation on unrelated re-renders."
      >
        <MemoDemo />
      </HookSection>

      <HookSection
        id="usecallback"
        name="useCallback"
        signature="const fn = useCallback(() => { ... }, [deps])"
        description="Caches a function reference between renders, so it only changes when its dependencies do. Used alongside React.memo to stop unnecessary child re-renders."
        usage="passing stable event handlers to memoized child components, dependencies of other hooks like useEffect."
      >
        <CallbackDemo />
      </HookSection>

      <HookSection
        id="usereducer"
        name="useReducer"
        signature="const [state, dispatch] = useReducer(reducer, initialState)"
        description="An alternative to useState for state with more complex update logic — a reducer function decides the next state from an action."
        usage="multi-field forms, undo/redo, state machines — anywhere updates depend on the action, not just a new value."
      >
        <ReducerDemo />
      </HookSection>

      <HookSection
        id="custom"
        name="Custom hooks"
        signature="function useTheme() { return useContext(ThemeContext) }"
        description="A custom hook is just a function whose name starts with 'use' that calls other hooks. It packages reusable logic — this whole page's theme handling is one: useTheme() wraps useContext() and throws a clear error if it's used outside the Provider."
        usage="sharing stateful logic between components without repeating it — data fetching, form handling, this ThemeContext setup."
      />
    </main>
  );
}

export default HooksGuide;
