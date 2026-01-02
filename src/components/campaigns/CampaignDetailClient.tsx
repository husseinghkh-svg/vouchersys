"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
    MessageCircle,
    ExternalLink,
    Printer,
    Plus,
    Trash2,
    Edit2,
    Save,
    X,
    User,
    Phone,
    DollarSign,
    Percent
} from "lucide-react"
import { formatCurrency, APP_CONFIG } from "@/lib/config"
import { updateCampaign, addVoucherToCampaign, removeVoucherFromCampaign, deleteCampaign } from "@/actions/campaign-edit-actions"
import { useLanguage } from "@/components/providers/LanguageProvider"

const content = {
    en: {
        createdOn: "Created on",
        printAll: "Print All",
        deleteCampaign: "Delete Campaign",
        vouchers: "Vouchers",
        addVoucher: "Add Voucher",
        edit: "Edit",
        save: "Save",
        cancel: "Cancel",
        viewQR: "View QR",
        sendWhatsApp: "Send WhatsApp",
        remove: "Remove",
        confirmDelete: "Are you sure you want to delete this voucher?",
        confirmDeleteCampaign: "Are you sure you want to delete this campaign and all its vouchers?",
        customerName: "Customer Name",
        customerPhone: "Phone Number",
        value: "Value",
        fixed: "Fixed",
        percentage: "Percentage",
        adding: "Adding...",
        noVouchers: "No vouchers in this campaign yet",
        qr: "QR",
        customer: "Customer",
        phone: "Phone",
        voucherCode: "Voucher Code",
        actions: "Actions",
    },
    ar: {
        createdOn: "تم الإنشاء في",
        printAll: "طباعة الكل",
        deleteCampaign: "حذف الحملة",
        vouchers: "القسائم",
        addVoucher: "إضافة قسيمة",
        edit: "تعديل",
        save: "حفظ",
        cancel: "إلغاء",
        viewQR: "عرض QR",
        sendWhatsApp: "إرسال واتساب",
        remove: "حذف",
        confirmDelete: "هل أنت متأكد من حذف هذه القسيمة؟",
        confirmDeleteCampaign: "هل أنت متأكد من حذف هذه الحملة وجميع قسائمها؟",
        customerName: "اسم العميل",
        customerPhone: "رقم الهاتف",
        value: "القيمة",
        fixed: "مبلغ ثابت",
        percentage: "نسبة مئوية",
        adding: "جاري الإضافة...",
        noVouchers: "لا توجد قسائم في هذه الحملة حتى الآن",
        qr: "QR",
        customer: "العميل",
        phone: "رقم الهاتف",
        voucherCode: "كود القسيمة",
        actions: "إجراءات",
    }
}

interface Voucher {
    id: string
    code: string
    value: number
    type: string
    status: string
    customerName: string | null
    customerPhone: string | null
}

interface Campaign {
    id: string
    name: string
    description: string | null
    startDate: Date
    vouchers: Voucher[]
}

export default function CampaignDetailClient({ campaign }: { campaign: Campaign }) {
    const router = useRouter()
    const { language } = useLanguage()
    const t = content[language]

    const [isEditing, setIsEditing] = useState(false)
    const [name, setName] = useState(campaign.name)
    const [description, setDescription] = useState(campaign.description || "")
    const [showAddForm, setShowAddForm] = useState(false)
    const [adding, setAdding] = useState(false)
    const [newVoucher, setNewVoucher] = useState({
        customerName: "",
        customerPhone: "",
        value: 10,
        type: "FIXED" as "FIXED" | "PERCENTAGE"
    })

    const handleSave = async () => {
        await updateCampaign(campaign.id, { name, description })
        setIsEditing(false)
    }

    const handleAddVoucher = async () => {
        if (!newVoucher.customerName || !newVoucher.customerPhone) return

        setAdding(true)
        const result = await addVoucherToCampaign(campaign.id, newVoucher)
        setAdding(false)

        if (result.success) {
            setShowAddForm(false)
            setNewVoucher({ customerName: "", customerPhone: "", value: 10, type: "FIXED" })
            router.refresh()
        } else {
            alert(result.error)
        }
    }

    const handleRemoveVoucher = async (voucherId: string) => {
        if (!confirm(t.confirmDelete)) return
        await removeVoucherFromCampaign(voucherId, campaign.id)
        router.refresh()
    }

    const handleDeleteCampaign = async () => {
        if (!confirm(t.confirmDeleteCampaign)) return
        const result = await deleteCampaign(campaign.id)
        if (result.success) {
            router.push("/admin/campaigns")
        }
    }

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    {isEditing ? (
                        <div className="space-y-3">
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="text-3xl font-black text-slate-900 bg-transparent border-b-2 border-blue-500 outline-none w-full"
                            />
                            <input
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="وصف الحملة (اختياري)"
                                className="text-slate-500 bg-transparent border-b border-slate-200 outline-none w-full"
                            />
                        </div>
                    ) : (
                        <>
                            <h1 className="text-3xl font-black text-slate-900">{campaign.name}</h1>
                            <p className="text-slate-500 mt-1">
                                {t.createdOn} {new Date(campaign.startDate).toLocaleDateString(language === "ar" ? "ar-EG" : "en-US")}
                            </p>
                            {campaign.description && (
                                <p className="text-slate-600 mt-2">{campaign.description}</p>
                            )}
                        </>
                    )}
                </div>
                <div className="flex gap-3">
                    {isEditing ? (
                        <>
                            <button
                                onClick={handleSave}
                                className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-emerald-700"
                            >
                                <Save size={18} />
                                {t.save}
                            </button>
                            <button
                                onClick={() => setIsEditing(false)}
                                className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-xl font-bold hover:bg-slate-200"
                            >
                                <X size={18} />
                                {t.cancel}
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-bold hover:bg-blue-100"
                            >
                                <Edit2 size={18} />
                                {t.edit}
                            </button>
                            <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl font-bold text-slate-700 hover:bg-slate-50">
                                <Printer size={18} />
                                {t.printAll}
                            </button>
                            <button
                                onClick={handleDeleteCampaign}
                                className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl font-bold hover:bg-red-100"
                            >
                                <Trash2 size={18} />
                                {t.deleteCampaign}
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* Vouchers Table */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-slate-800">{t.vouchers} ({campaign.vouchers.length})</h2>
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        {t.addVoucher}
                    </button>
                </div>

                {/* Add Voucher Form */}
                {showAddForm && (
                    <div className="p-6 bg-blue-50 border-b border-blue-100">
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">{t.customerName}</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={newVoucher.customerName}
                                        onChange={(e) => setNewVoucher(v => ({ ...v, customerName: e.target.value }))}
                                        className="w-full p-3 pr-10 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <User size={18} className="absolute right-3 top-3.5 text-slate-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">{t.customerPhone}</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={newVoucher.customerPhone}
                                        onChange={(e) => setNewVoucher(v => ({ ...v, customerPhone: e.target.value }))}
                                        className="w-full p-3 pr-10 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                        dir="ltr"
                                    />
                                    <Phone size={18} className="absolute right-3 top-3.5 text-slate-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">{t.value}</label>
                                <input
                                    type="number"
                                    value={newVoucher.value}
                                    onChange={(e) => setNewVoucher(v => ({ ...v, value: parseFloat(e.target.value) || 0 }))}
                                    className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">النوع</label>
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setNewVoucher(v => ({ ...v, type: "FIXED" }))}
                                        className={`flex-1 p-3 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${newVoucher.type === "FIXED"
                                                ? "bg-blue-600 text-white"
                                                : "bg-white border border-slate-200 text-slate-600"
                                            }`}
                                    >
                                        <DollarSign size={16} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setNewVoucher(v => ({ ...v, type: "PERCENTAGE" }))}
                                        className={`flex-1 p-3 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${newVoucher.type === "PERCENTAGE"
                                                ? "bg-blue-600 text-white"
                                                : "bg-white border border-slate-200 text-slate-600"
                                            }`}
                                    >
                                        <Percent size={16} />
                                    </button>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleAddVoucher}
                                    disabled={adding || !newVoucher.customerName || !newVoucher.customerPhone}
                                    className="flex-1 bg-emerald-600 text-white p-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50"
                                >
                                    {adding ? t.adding : t.addVoucher}
                                </button>
                                <button
                                    onClick={() => setShowAddForm(false)}
                                    className="bg-slate-200 text-slate-700 p-3 rounded-xl font-bold hover:bg-slate-300"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {campaign.vouchers.length === 0 ? (
                    <div className="p-12 text-center text-slate-500">
                        {t.noVouchers}
                    </div>
                ) : (
                    <table className="w-full text-right">
                        <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                            <tr>
                                <th className="px-4 py-4">{t.qr}</th>
                                <th className="px-4 py-4">{t.customer}</th>
                                <th className="px-4 py-4">{t.phone}</th>
                                <th className="px-4 py-4">{t.voucherCode}</th>
                                <th className="px-4 py-4">{t.value}</th>
                                <th className="px-4 py-4">{t.actions}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {campaign.vouchers.map((voucher) => (
                                <tr key={voucher.id} className="hover:bg-blue-50/30 transition-colors">
                                    <td className="px-4 py-4">
                                        <Link
                                            href={`/voucher/${voucher.code}`}
                                            target="_blank"
                                            className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg font-bold text-sm hover:bg-blue-100 transition-colors"
                                        >
                                            <ExternalLink size={14} />
                                            {t.viewQR}
                                        </Link>
                                    </td>
                                    <td className="px-4 py-4 font-bold text-slate-900">
                                        {voucher.customerName || "-"}
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 font-mono">
                                        {voucher.customerPhone || "-"}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="bg-slate-100 px-3 py-1 rounded-lg font-mono font-bold text-slate-600 select-all">
                                            {voucher.code}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-bold">
                                        {formatCurrency(voucher.value, voucher.type)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            {voucher.customerPhone && (
                                                <a
                                                    href={`https://wa.me/${voucher.customerPhone}?text=${encodeURIComponent(`مرحباً ${voucher.customerName || ""}، تفضل قسيمة الخصم الخاصة بك:\n\n🎁 قيمة الخصم: ${formatCurrency(voucher.value, voucher.type)}\n\n📲 ${APP_CONFIG.appUrl}/voucher/${voucher.code}`)}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-2 rounded-lg font-bold text-sm hover:bg-emerald-100 transition-colors"
                                                >
                                                    <MessageCircle size={14} />
                                                </a>
                                            )}
                                            <button
                                                onClick={() => handleRemoveVoucher(voucher.id)}
                                                className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-3 py-2 rounded-lg font-bold text-sm hover:bg-red-100 transition-colors"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}
