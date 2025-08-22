// Haptic feedback utility for enhanced user experience
export class HapticFeedback {
  static isSupported(): boolean {
    return "vibrate" in navigator || "hapticFeedback" in navigator
  }

  static light() {
    if ("vibrate" in navigator) {
      navigator.vibrate(10)
    }
  }

  static medium() {
    if ("vibrate" in navigator) {
      navigator.vibrate(20)
    }
  }

  static heavy() {
    if ("vibrate" in navigator) {
      navigator.vibrate([30, 10, 30])
    }
  }

  static success() {
    if ("vibrate" in navigator) {
      navigator.vibrate([10, 5, 10])
    }
  }

  static error() {
    if ("vibrate" in navigator) {
      navigator.vibrate([50, 20, 50, 20, 50])
    }
  }

  static notification() {
    if ("vibrate" in navigator) {
      navigator.vibrate([15, 10, 15])
    }
  }

  static heartbeat() {
    if ("vibrate" in navigator) {
      navigator.vibrate([20, 30, 20, 30, 20])
    }
  }
}
