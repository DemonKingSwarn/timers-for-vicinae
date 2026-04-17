/// <reference types="@vicinae/api">

/*
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 */

type ExtensionPreferences = {
  /** Selected Sound - Sound played when a timer finishes. */
	"selectedSound"?: "alarmClock.wav" | "dismemberedWoodpecker.wav" | "fluteRiff.wav" | "levelUp.wav" | "pianoChime.wav" | "terminator.wav" | "speak_timer_name";

	/** Timer Alert Volume - Volume of the alert sound. Decimal between 0 and 1. */
	"volumeSetting": string;

	/** Timer Alert Type - Whether or not to play the timer alert sound continuously until dismissed. */
	"ringContinuously": boolean;

	/** Show Menu Bar Icon When - When to show icon in menubar. */
	"showMenuBarIconWhen": "always" | "onlyWhenNotRunning" | "onlyWhenRunning" | "never";

	/** Show Title in Menu Bar - Whether or not to show the timer or stopwatch title in the menu bar. */
	"showTitleInMenuBar": boolean;

	/** Copy on Stopwatch Stop - Whether or not to copy the elapsed time on a stopwatch when it is stopped. */
	"copyOnSwStop": boolean;

	/** Close Window on Timer Start - Whether or not to close the Vicinae window when a timer or stopwatch is started. */
	"closeWindowOnTimerStart": boolean;

	/** Custom Timer Form Bypass - For the 'Start Custom Timer' command, skip the timer add form if any hour, minute, or second arguments are given. */
	"customTimerFormBypass": boolean;

	/** New Timer Input Order - Order for input fields in new timer form. */
	"newTimerInputOrder": "hhmmss" | "ssmmhh";
}

declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Command: Start 2 Minute Timer */
	export type Start2minuteTimer = ExtensionPreferences & {
		
	}

	/** Command: Start 5 Minute Timer */
	export type Start5minuteTimer = ExtensionPreferences & {
		
	}

	/** Command: Start 10 Minute Timer */
	export type Start10minuteTimer = ExtensionPreferences & {
		
	}

	/** Command: Start 15 Minute Timer */
	export type Start15minuteTimer = ExtensionPreferences & {
		
	}

	/** Command: Start 25 Minute Timer */
	export type Start25minuteTimer = ExtensionPreferences & {
		
	}

	/** Command: Start 30 Minute Timer */
	export type Start30minuteTimer = ExtensionPreferences & {
		
	}

	/** Command: Start 45 Minute Timer */
	export type Start45minuteTimer = ExtensionPreferences & {
		
	}

	/** Command: Start 60 Minute Timer */
	export type Start60minuteTimer = ExtensionPreferences & {
		
	}

	/** Command: Start 90 Minute Timer */
	export type Start90minuteTimer = ExtensionPreferences & {
		
	}

	/** Command: Start Custom Timer */
	export type StartCustomTimer = ExtensionPreferences & {
		
	}

	/** Command: Manage Timers */
	export type ManageTimers = ExtensionPreferences & {
		
	}

	/** Command: Timers Menu Bar */
	export type TimersMenuBar = ExtensionPreferences & {
		
	}

	/** Command: Start Stopwatch */
	export type StartStopwatch = ExtensionPreferences & {
		
	}

	/** Command: Manage Stopwatches */
	export type ManageStopwatches = ExtensionPreferences & {
		
	}

	/** Command: Dismiss Ringing Timer */
	export type DismissTimerAlert = ExtensionPreferences & {
		
	}

	/** Command: Stopwatch Menu Bar */
	export type StopwatchMenuBar = ExtensionPreferences & {
		
	}

	/** Command: Preview Alert Sounds */
	export type PreviewAlertSounds = ExtensionPreferences & {
		
	}

	/** Command: Stop Running Timer */
	export type StopRunningTimer = ExtensionPreferences & {
		
	}

	/** Command: Configure Presets in Menu Bar */
	export type ConfigureMenubarPresets = ExtensionPreferences & {
		
	}
}

declare namespace Arguments {
  /** Command: Start 2 Minute Timer */
	export type Start2minuteTimer = {
		
	}

	/** Command: Start 5 Minute Timer */
	export type Start5minuteTimer = {
		
	}

	/** Command: Start 10 Minute Timer */
	export type Start10minuteTimer = {
		
	}

	/** Command: Start 15 Minute Timer */
	export type Start15minuteTimer = {
		
	}

	/** Command: Start 25 Minute Timer */
	export type Start25minuteTimer = {
		
	}

	/** Command: Start 30 Minute Timer */
	export type Start30minuteTimer = {
		
	}

	/** Command: Start 45 Minute Timer */
	export type Start45minuteTimer = {
		
	}

	/** Command: Start 60 Minute Timer */
	export type Start60minuteTimer = {
		
	}

	/** Command: Start 90 Minute Timer */
	export type Start90minuteTimer = {
		
	}

	/** Command: Start Custom Timer */
	export type StartCustomTimer = {
		/** hours */
		"hours": string

		/** minutes */
		"minutes": string

		/** seconds */
		"seconds": string
	}

	/** Command: Manage Timers */
	export type ManageTimers = {
		
	}

	/** Command: Timers Menu Bar */
	export type TimersMenuBar = {
		
	}

	/** Command: Start Stopwatch */
	export type StartStopwatch = {
		/** stopwatch name */
		"name": string
	}

	/** Command: Manage Stopwatches */
	export type ManageStopwatches = {
		
	}

	/** Command: Dismiss Ringing Timer */
	export type DismissTimerAlert = {
		
	}

	/** Command: Stopwatch Menu Bar */
	export type StopwatchMenuBar = {
		
	}

	/** Command: Preview Alert Sounds */
	export type PreviewAlertSounds = {
		
	}

	/** Command: Stop Running Timer */
	export type StopRunningTimer = {
		
	}

	/** Command: Configure Presets in Menu Bar */
	export type ConfigureMenubarPresets = {
		
	}
}