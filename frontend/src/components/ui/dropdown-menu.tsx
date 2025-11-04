"use client"

import React, { createContext, useContext, useRef, useState, useEffect } from "react"

type DropdownContextValue = {
  open: boolean
  setOpen: (v: boolean) => void
  triggerRef: React.RefObject<HTMLButtonElement>
}

const DropdownContext = createContext<DropdownContextValue | null>(null)

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  // Close on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!open) return
      const target = e.target as Node
      const menu = document.getElementById("__dropdown_menu_content")
      if (menu && !menu.contains(target) && !triggerRef.current?.contains(target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", onDocClick)
    return () => document.removeEventListener("mousedown", onDocClick)
  }, [open])

  return (
    <DropdownContext.Provider value={{ open, setOpen, triggerRef }}>
      {children}
    </DropdownContext.Provider>
  )
}

export function DropdownMenuTrigger({ asChild, children }: { asChild?: boolean, children: React.ReactElement }) {
  const ctx = useContext(DropdownContext)!
  const child = React.Children.only(children)
  if (asChild) {
    return React.cloneElement(child, {
      ref: ctx.triggerRef,
      onClick: (e: any) => { child.props.onClick?.(e); ctx.setOpen(!ctx.open) },
      "aria-haspopup": "menu",
      "aria-expanded": ctx.open,
    })
  }
  return (
    <button ref={ctx.triggerRef} onClick={() => ctx.setOpen(!ctx.open)} aria-haspopup="menu" aria-expanded={ctx.open}>
      {children}
    </button>
  )
}

export function DropdownMenuContent({ children, align = "end", className }: { children: React.ReactNode, align?: "start" | "end", className?: string }) {
  const ctx = useContext(DropdownContext)!
  const contentRef = useRef<HTMLDivElement>(null)
  
  // Expose close function for manual closing
  useEffect(() => {
    if (ctx.open) {
      (window as any).__dropdown_menu_context = ctx
    }
    return () => {
      if (!ctx.open) {
        delete (window as any).__dropdown_menu_context
      }
    }
  }, [ctx.open, ctx])

  // Position dropdown dynamically based on trigger button
  useEffect(() => {
    if (!ctx.open) return

    const updatePosition = () => {
      if (!ctx.triggerRef.current || !contentRef.current) return
      
      const trigger = ctx.triggerRef.current
      const content = contentRef.current
      const rect = trigger.getBoundingClientRect()
      
      // Position below the trigger with comfortable spacing (16px)
      const spacing = 16
      if (align === "end") {
        content.style.top = `${rect.bottom + spacing}px`
        content.style.right = `${window.innerWidth - rect.right}px`
        content.style.left = 'auto'
      } else {
        content.style.top = `${rect.bottom + spacing}px`
        content.style.left = `${rect.left}px`
        content.style.right = 'auto'
      }
      
      // Get content dimensions (should already be rendered)
      const contentRect = content.getBoundingClientRect()
      
      // Adjust if it would go off screen bottom
      if (contentRect.bottom > window.innerHeight - 10) {
        content.style.top = `${rect.top - contentRect.height - spacing}px` // Show above if no space below
      }
      
      // Adjust horizontal position if needed
      if (align === "end" && contentRect.left < 10) {
        content.style.right = '12px'
        content.style.left = 'auto'
      } else if (align === "start" && contentRect.right > window.innerWidth - 10) {
        content.style.left = `${window.innerWidth - contentRect.width - 12}px`
        content.style.right = 'auto'
      }
    }

    // Initial position
    updatePosition()
    
    // Update position on scroll or resize
    window.addEventListener('scroll', updatePosition, true)
    window.addEventListener('resize', updatePosition)
    
    return () => {
      window.removeEventListener('scroll', updatePosition, true)
      window.removeEventListener('resize', updatePosition)
    }
  }, [ctx.open, align, ctx.triggerRef])

  if (!ctx.open) return null
  return (
    <div
      ref={contentRef}
      id="__dropdown_menu_content"
      role="menu"
      onClick={(e) => {
        // Close when clicking outside interactive elements
        const target = e.target as HTMLElement
        if (target.closest('a[href], button[onclick]')) {
          setTimeout(() => ctx.setOpen(false), 100)
        }
      }}
      className={[
        "z-50 min-w-[12rem] rounded-md border bg-white p-1 shadow-md focus:outline-none",
        className || ""
      ].join(" ")}
      style={{ position: "fixed" }}
    >
      {children}
    </div>
  )
}

export function DropdownMenuItem({ children, onClick, className, disabled }: { children: React.ReactNode, onClick?: () => void, className?: string, disabled?: boolean }) {
  const cls = [
    "flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none",
    disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100",
    className || ""
  ].join(" ")
  return (
    <button type="button" role="menuitem" className={cls} onClick={disabled ? undefined : onClick} disabled={disabled}>
      {children}
    </button>
  )
}

export function DropdownMenuLabel({ children }: { children: React.ReactNode }) {
  return <div className="px-2 py-1.5 text-sm font-semibold text-gray-700">{children}</div>
}

export function DropdownMenuSeparator() {
  return <div className="my-1 h-px bg-gray-200" />
}


