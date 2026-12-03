/**
 * The disclosure that stands in front of the Accessibility settings.
 *
 * JODE is not an accessibility tool, so Google Play requires that, before the
 * user is sent to switch the lock service on, the app says in its own words
 * what the service does and does not touch, and asks for an explicit yes. Only
 * "Agree" goes on to the system screen; "No thanks" changes nothing. The dialog
 * cannot be dismissed by tapping outside it, so silence is never taken as
 * consent.
 *
 * Every path to {@link requestLockScreenPermission} goes through here or
 * through the onboarding page that shows the same text with its own Agree.
 */
import {Alert} from 'react-native';
import {requestLockScreenPermission} from '../native/LauncherModule';

/** Shared with the onboarding page, so every path shows the same words. */
export const LOCK_DISCLOSURE_TITLE = 'Double tap to lock';

/**
 * Names the API, says what is (not) accessed and why, and says how to undo it:
 * the points Google Play's prominent-disclosure policy asks for.
 */
export const LOCK_DISCLOSURE_BODY =
  'JODE uses Android’s AccessibilityService API for one optional feature: ' +
  'turning the display off when you double tap an empty part of the home ' +
  'screen, just like the power button. Fingerprint and face unlock keep ' +
  'working.\n\n' +
  'The service cannot read your screen or see what you type. JODE does not ' +
  'collect, store or share any personal or sensitive data through it.\n\n' +
  'If you agree, Android’s Accessibility settings will open. Find JODE there ' +
  'and switch it on. You can switch it off at any time.';

/** Explains the lock service and, only on "Agree", opens Accessibility settings. */
export function askToEnableLock(): void {
  Alert.alert(
    `${LOCK_DISCLOSURE_TITLE}?`,
    LOCK_DISCLOSURE_BODY,
    [
      {text: 'No thanks', style: 'cancel'},
      {text: 'Agree', onPress: requestLockScreenPermission},
    ],
    {cancelable: false},
  );
}
