// Points packages configuration
export const POINTS_PACKAGES = [
    {
        id: "free",
        name: "تجربة مجانية",
        points: 5,
        price: 0,
        popular: false,
        features: ["5 قسائم", "صلاحية دائمة", "تجربة النظام"]
    },
    {
        id: "starter",
        name: "المبتدئ",
        points: 100,
        price: 10,
        popular: false,
        features: ["100 قسيمة", "صلاحية دائمة", "دعم فني"]
    },
    {
        id: "pro",
        name: "الاحترافي",
        points: 300,
        price: 20,
        popular: true,
        features: ["300 قسيمة", "صلاحية دائمة", "دعم أولوية", "تقارير متقدمة"]
    },
    {
        id: "business",
        name: "الأعمال",
        points: 500,
        price: 40,
        popular: false,
        features: ["500 قسيمة", "صلاحية دائمة", "دعم مخصص", "تقارير متقدمة"]
    },
    {
        id: "enterprise",
        name: "المؤسسات",
        points: 1000,
        price: 60,
        popular: false,
        features: ["1000 قسيمة", "صلاحية دائمة", "دعم VIP", "تقارير مخصصة", "API"]
    }
] as const

export type PackageId = typeof POINTS_PACKAGES[number]["id"]
