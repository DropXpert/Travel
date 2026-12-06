"use client";

import { useRef, useState } from "react";
import { profileTypeLabels } from "@/domain/travel";
import { demoAccounts, demoProfileFor, updateDemo, useDemoTravel } from "./demo-travel";
import { Dialog } from "./dialog";
import styles from "./site.module.css";

export function DemoAccount() {
  const { state, ready, damaged } = useDemoTravel();
  const dialog = useRef<HTMLDialogElement>(null);
  const reset = useRef<HTMLButtonElement>(null);
  const keep = useRef<HTMLButtonElement>(null);
  const [confirming, setConfirming] = useState(false);
  const [notice, setNotice] = useState("");
  const account = demoProfileFor(state.account);

  function changeConfirmation(next: boolean) {
    setConfirming(next);
    requestAnimationFrame(() => (next ? keep : reset).current?.focus());
  }

  return (
    <div className={styles.demoBar}>
      <div className={styles.container}>
        <button type="button" className={styles.buttonText} aria-haspopup="dialog" disabled={!ready}
          onClick={() => { setNotice(""); dialog.current?.showModal(); }}>
          Switch Traveller <span>· {profileTypeLabels[account.group]}</span>
        </button>
      </div>
      <Dialog id="demo-account" title="Switch Traveller" dialogRef={dialog} onClose={() => setConfirming(false)}>
        {damaged && <p role="alert">Saved activity could not be loaded. Reset it to continue.</p>}
        <fieldset className={styles.travellerPicker} disabled={damaged || confirming}>
          <legend>Choose traveller</legend>
          {demoAccounts.map(({ id, group, displayName }) => (
            <label key={id} className={styles.travellerOption}>
              <input type="radio" name="demo-traveller" value={id} checked={state.account === id} onChange={async (event) => {
                const result = await updateDemo({ type: "switch", account: event.currentTarget.value });
                setNotice(result.ok ? "Traveller switched." : result.error);
              }} />
              <span className={styles.avatar} data-group={group} aria-hidden="true">
                {displayName.replace(/^The /, "").split(/[\s&]+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
              </span>
              <span className={styles.travellerText}>
                <strong>{displayName}</strong>
                <small>{profileTypeLabels[group]}</small>
              </span>
              <span className={styles.travellerCheck} aria-hidden="true" />
            </label>
          ))}
        </fieldset>
        <p role="status">{notice}</p>
        {confirming ? (
          <>
            <p>Resetting clears trips you created, request activity, photos, feedback and saved locations on this device. Your drafts and saved trips are kept.</p>
            <div className={styles.dialogActions}>
              <button ref={keep} className={styles.buttonOutline} type="button" onClick={() => changeConfirmation(false)}>Keep activity</button>
              <button className={styles.buttonPrimary} type="button" onClick={async () => {
                const result = await updateDemo({ type: "reset" });
                setNotice(result.ok ? "Activity reset." : result.error);
                if (result.ok) changeConfirmation(false);
              }}>Confirm reset</button>
            </div>
          </>
        ) : <button ref={reset} className={styles.buttonOutline} type="button" onClick={() => changeConfirmation(true)}>Reset activity</button>}
      </Dialog>
    </div>
  );
}
