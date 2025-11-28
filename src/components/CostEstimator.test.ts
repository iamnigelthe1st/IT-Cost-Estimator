import { describe, it, expect, beforeEach, vi } from "vitest";
import { mount } from "@vue/test-utils";
import CostEstimator from "./CostEstimator.vue";

describe("CostEstimator Component", () => {
  let wrapper: any;

  beforeEach(() => {
    wrapper = mount(CostEstimator, {
      props: {
        toast: null,
      },
    });
  });

  describe("Initial State", () => {
    it("should render the component", () => {
      expect(wrapper.exists()).toBe(true);
    });

    it("should have default values", () => {
      expect(wrapper.vm.projectName).toBe("");
      expect(wrapper.vm.projectType).toBe("Web App");
      expect(wrapper.vm.features).toBe(5);
      expect(wrapper.vm.integration).toBe(5);
      expect(wrapper.vm.uiux).toBe(5);
      expect(wrapper.vm.security).toBe(5);
      expect(wrapper.vm.juniorCount).toBe(0);
      expect(wrapper.vm.midCount).toBe(1);
      expect(wrapper.vm.seniorCount).toBe(1);
    });

    it("should display project details card", () => {
      expect(wrapper.find("h2").text()).toContain("Project Details");
    });
  });

  describe("Form Inputs", () => {
    it("should update project name", async () => {
      const input = wrapper.find('input[type="text"]');
      await input.setValue("Test Project");
      expect(wrapper.vm.projectName).toBe("Test Project");
    });

    it("should update project type", async () => {
      const select = wrapper.find("select");
      await select.setValue("Mobile App");
      expect(wrapper.vm.projectType).toBe("Mobile App");
    });

    it("should update complexity sliders", async () => {
      const sliders = wrapper.findAll('input[type="range"]');

      await sliders[0].setValue(8);
      expect(wrapper.vm.features).toBe(8);

      await sliders[1].setValue(7);
      expect(wrapper.vm.integration).toBe(7);
    });

    it("should update team composition", async () => {
      const numberInputs = wrapper.findAll('input[type="number"]');

      await numberInputs[0].setValue(2);
      expect(wrapper.vm.juniorCount).toBe(2);

      await numberInputs[1].setValue(3);
      expect(wrapper.vm.midCount).toBe(3);

      await numberInputs[2].setValue(1);
      expect(wrapper.vm.seniorCount).toBe(1);
    });
  });

  describe("Calculations", () => {
    it("should calculate total complexity correctly", async () => {
      wrapper.vm.features = 8;
      wrapper.vm.integration = 6;
      wrapper.vm.uiux = 7;
      wrapper.vm.security = 9;

      await wrapper.vm.$nextTick();
      expect(wrapper.vm.totalComplexity).toBe(7.5);
    });

    it("should calculate estimated hours", async () => {
      wrapper.vm.features = 5;
      wrapper.vm.integration = 5;
      wrapper.vm.uiux = 5;
      wrapper.vm.security = 5;
      wrapper.vm.projectType = "Web App";
      wrapper.vm.juniorCount = 0;
      wrapper.vm.midCount = 1;
      wrapper.vm.seniorCount = 1;

      await wrapper.vm.$nextTick();
      expect(wrapper.vm.estimatedHours).toBe(500); // (5+5+5+5)/4 * 100 * 1.0
    });

    it("should calculate timeline in weeks", async () => {
      wrapper.vm.features = 5;
      wrapper.vm.integration = 5;
      wrapper.vm.uiux = 5;
      wrapper.vm.security = 5;
      wrapper.vm.juniorCount = 0;
      wrapper.vm.midCount = 1;
      wrapper.vm.seniorCount = 1;

      await wrapper.vm.$nextTick();
      // 500 hours / (2 members * 40 hrs/week) = 6.25 -> ceil = 7
      expect(wrapper.vm.timelineWeeks).toBe(7);
    });

    it("should calculate cost range", async () => {
      wrapper.vm.features = 5;
      wrapper.vm.integration = 5;
      wrapper.vm.uiux = 5;
      wrapper.vm.security = 5;
      wrapper.vm.juniorCount = 1;
      wrapper.vm.midCount = 1;
      wrapper.vm.seniorCount = 0;

      await wrapper.vm.$nextTick();

      // (1 junior * 30 + 1 mid * 60) * 500 = 45,000 min
      // (1 junior * 50 + 1 mid * 90) * 500 = 70,000 max
      expect(wrapper.vm.costRange.min).toBe(45000);
      expect(wrapper.vm.costRange.max).toBe(70000);
    });

    it("should calculate average cost", async () => {
      wrapper.vm.features = 5;
      wrapper.vm.integration = 5;
      wrapper.vm.uiux = 5;
      wrapper.vm.security = 5;
      wrapper.vm.juniorCount = 1;
      wrapper.vm.midCount = 1;
      wrapper.vm.seniorCount = 0;

      await wrapper.vm.$nextTick();
      expect(wrapper.vm.averageCost).toBe(57500); // (45000 + 70000) / 2
    });

    it("should return 0 hours when no team members", async () => {
      wrapper.vm.juniorCount = 0;
      wrapper.vm.midCount = 0;
      wrapper.vm.seniorCount = 0;

      await wrapper.vm.$nextTick();
      expect(wrapper.vm.estimatedHours).toBe(0);
      expect(wrapper.vm.timelineWeeks).toBe(0);
    });
  });

  describe("Project Type Multipliers", () => {
    it("should apply correct multiplier for Mobile App", async () => {
      wrapper.vm.features = 5;
      wrapper.vm.integration = 5;
      wrapper.vm.uiux = 5;
      wrapper.vm.security = 5;
      wrapper.vm.projectType = "Mobile App";
      wrapper.vm.juniorCount = 1;
      wrapper.vm.midCount = 0;
      wrapper.vm.seniorCount = 0;

      await wrapper.vm.$nextTick();
      expect(wrapper.vm.estimatedHours).toBe(600); // 500 * 1.2
    });

    it("should apply correct multiplier for API Development", async () => {
      wrapper.vm.features = 5;
      wrapper.vm.integration = 5;
      wrapper.vm.uiux = 5;
      wrapper.vm.security = 5;
      wrapper.vm.projectType = "API Development";
      wrapper.vm.juniorCount = 1;
      wrapper.vm.midCount = 0;
      wrapper.vm.seniorCount = 0;

      await wrapper.vm.$nextTick();
      expect(wrapper.vm.estimatedHours).toBe(400); // 500 * 0.8
    });
  });

  describe("Team Composition", () => {
    it("should calculate total team members", async () => {
      wrapper.vm.juniorCount = 2;
      wrapper.vm.midCount = 3;
      wrapper.vm.seniorCount = 1;

      await wrapper.vm.$nextTick();
      expect(wrapper.vm.totalTeamMembers).toBe(6);
    });

    it("should build team composition array", async () => {
      wrapper.vm.juniorCount = 2;
      wrapper.vm.midCount = 0;
      wrapper.vm.seniorCount = 1;

      await wrapper.vm.$nextTick();
      const team = wrapper.vm.teamComposition;
      expect(team).toHaveLength(2);
      expect(team[0]).toEqual({ level: "junior", count: 2 });
      expect(team[1]).toEqual({ level: "senior", count: 1 });
    });
  });

  describe("Save Functionality", () => {
    it("should not save without project name", async () => {
      const mockToast = {
        addToast: vi.fn(),
      };

      wrapper = mount(CostEstimator, {
        props: { toast: mockToast },
      });

      wrapper.vm.projectName = "";
      await wrapper.vm.saveEstimate();

      expect(mockToast.addToast).toHaveBeenCalledWith(
        "Please enter a project name",
        "error"
      );
    });

    it("should not save without team members", async () => {
      const mockToast = {
        addToast: vi.fn(),
      };

      wrapper = mount(CostEstimator, {
        props: { toast: mockToast },
      });

      wrapper.vm.projectName = "Test Project";
      wrapper.vm.juniorCount = 0;
      wrapper.vm.midCount = 0;
      wrapper.vm.seniorCount = 0;

      await wrapper.vm.saveEstimate();

      expect(mockToast.addToast).toHaveBeenCalledWith(
        "Please add at least one team member",
        "error"
      );
    });

    it("should save estimate successfully", async () => {
      const mockToast = {
        addToast: vi.fn(),
      };

      // Mock localStorage
      const localStorageMock = {
        getItem: vi.fn(() => "[]"),
        setItem: vi.fn(),
      };
      Object.defineProperty(window, "localStorage", {
        value: localStorageMock,
        writable: true,
      });

      wrapper = mount(CostEstimator, {
        props: { toast: mockToast },
      });

      wrapper.vm.projectName = "Test Project";
      wrapper.vm.projectType = "Web App";
      wrapper.vm.juniorCount = 1;

      await wrapper.vm.saveEstimate();

      expect(mockToast.addToast).toHaveBeenCalledWith(
        "Estimate saved successfully!",
        "success"
      );
      expect(localStorageMock.setItem).toHaveBeenCalled();
    });
  });

  describe("Reset Functionality", () => {
    it("should reset form to default values", async () => {
      wrapper.vm.projectName = "Test";
      wrapper.vm.projectType = "Mobile App";
      wrapper.vm.features = 8;
      wrapper.vm.juniorCount = 5;

      await wrapper.vm.resetForm();

      expect(wrapper.vm.projectName).toBe("");
      expect(wrapper.vm.projectType).toBe("Web App");
      expect(wrapper.vm.features).toBe(5);
      expect(wrapper.vm.juniorCount).toBe(0);
    });
  });

  describe("Load Estimate", () => {
    it("should load estimate data", async () => {
      const mockToast = {
        addToast: vi.fn(),
      };

      wrapper = mount(CostEstimator, {
        props: { toast: mockToast },
      });

      const estimate = {
        id: "123",
        projectName: "Loaded Project",
        projectType: "Mobile App",
        features: 8,
        integration: 7,
        uiux: 9,
        security: 6,
        team: [
          { level: "junior", count: 2 },
          { level: "mid", count: 3 },
          { level: "senior", count: 1 },
        ],
        estimatedHours: 1000,
        timelineWeeks: 5,
        costRange: { min: 50000, max: 80000 },
        createdAt: new Date().toISOString(),
      };

      wrapper.vm.loadEstimate(estimate);

      expect(wrapper.vm.projectName).toBe("Loaded Project (Copy)");
      expect(wrapper.vm.projectType).toBe("Mobile App");
      expect(wrapper.vm.features).toBe(8);
      expect(wrapper.vm.juniorCount).toBe(2);
      expect(wrapper.vm.midCount).toBe(3);
      expect(wrapper.vm.seniorCount).toBe(1);
      expect(mockToast.addToast).toHaveBeenCalledWith(
        "Estimate loaded successfully!",
        "info"
      );
    });
  });

  describe("Chart Data", () => {
    it("should generate chart data correctly", async () => {
      wrapper.vm.juniorCount = 1;
      wrapper.vm.midCount = 1;
      wrapper.vm.seniorCount = 1;
      wrapper.vm.features = 5;
      wrapper.vm.integration = 5;
      wrapper.vm.uiux = 5;
      wrapper.vm.security = 5;

      await wrapper.vm.$nextTick();

      const chartData = wrapper.vm.chartData;
      expect(chartData).toHaveLength(3);
      expect(chartData[0].label).toBe("Junior Dev");
      expect(chartData[1].label).toBe("Mid Dev");
      expect(chartData[2].label).toBe("Senior Dev");
    });

    it("should not include developers with 0 count in chart", async () => {
      wrapper.vm.juniorCount = 0;
      wrapper.vm.midCount = 1;
      wrapper.vm.seniorCount = 0;

      await wrapper.vm.$nextTick();

      const chartData = wrapper.vm.chartData;
      expect(chartData).toHaveLength(1);
      expect(chartData[0].label).toBe("Mid Dev");
    });
  });
});
