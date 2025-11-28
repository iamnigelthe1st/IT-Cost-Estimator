import { describe, it, expect, beforeEach, vi } from "vitest";
import { mount } from "@vue/test-utils";
import ToastNotification from "./ToastNotification.vue";

describe("ToastNotification Component", () => {
  let wrapper: any;

  beforeEach(() => {
    wrapper = mount(ToastNotification);
    vi.useFakeTimers();
  });

  it("should render the component", () => {
    expect(wrapper.exists()).toBe(true);
  });

  it("should add a toast notification", () => {
    wrapper.vm.addToast("Test message", "success");
    expect(wrapper.vm.toasts).toHaveLength(1);
    expect(wrapper.vm.toasts[0].message).toBe("Test message");
    expect(wrapper.vm.toasts[0].type).toBe("success");
  });

  it("should add multiple toasts", () => {
    wrapper.vm.addToast("Message 1", "success");
    wrapper.vm.addToast("Message 2", "error");
    expect(wrapper.vm.toasts).toHaveLength(2);
  });

  it("should auto-remove toast after 3 seconds", () => {
    wrapper.vm.addToast("Test message", "info");
    expect(wrapper.vm.toasts).toHaveLength(1);

    vi.advanceTimersByTime(3000);
    expect(wrapper.vm.toasts).toHaveLength(0);
  });

  it("should manually remove toast", () => {
    wrapper.vm.addToast("Test message", "success");
    const toastId = wrapper.vm.toasts[0].id;

    wrapper.vm.removeToast(toastId);
    expect(wrapper.vm.toasts).toHaveLength(0);
  });

  it("should display different toast types", async () => {
    wrapper.vm.addToast("Success", "success");
    wrapper.vm.addToast("Error", "error");
    wrapper.vm.addToast("Info", "info");
    wrapper.vm.addToast("Warning", "warning");

    await wrapper.vm.$nextTick();

    const alerts = wrapper.findAll(".alert");
    expect(alerts).toHaveLength(4);
    expect(alerts[0].classes()).toContain("alert-success");
    expect(alerts[1].classes()).toContain("alert-error");
    expect(alerts[2].classes()).toContain("alert-info");
    expect(alerts[3].classes()).toContain("alert-warning");
  });

  it('should use default type "info" if not specified', () => {
    wrapper.vm.addToast("Default message");
    expect(wrapper.vm.toasts[0].type).toBe("info");
  });
});
