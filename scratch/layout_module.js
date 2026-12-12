(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[6750],{
  17012:(e,t,r)=>{
    "use strict";
    r.d(t,{
      HH:()=>s,Ub:()=>a,jt:()=>i
    });
    var n=r(12115);
    function a(e){
      let t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=(0,n.useCallback)(t=>{
        let r=window.matchMedia(e);
        return r.addEventListener("change",t),()=>r.removeEventListener("change",t)
      },[e]);
      return(0,n.useSyncExternalStore)(r,()=>window.matchMedia(e).matches,()=>t)
    }let i=()=>a("(prefers-reduced-motion: reduce)",!1),s=()=>a("(hover: hover) and (pointer: fine)",!1)
  },24351:(e,t,r)=>{
    "use strict";
    r.d(t,{
      Preloader:()=>l
    });
    var n=r(95155),a=r(12115),i=r(64269);
    let s="cubic-bezier(0.16, 1, 0.3, 1)";
    function l(e){
      let{
        skills:t
      }=e,[r,l]=(0,a.useState)(!1),o=(0,a.useRef)(null),c=(0,a.useRef)(null),d=(0,a.useRef)(null);
      if((0,a.useEffect)(()=>{
        let e,r=o.current;
        if(!r)return;
        if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return void l(!0);
        let n=0,a=t.map((e,t)=>Math.max(.12,.8**t)),u=Math.min(700,3300/a.reduce((e,t)=>e+t,0)),m=e=>a[e]*u*(e<3?.75:1),h=performance.now(),p=t=>{
          h+=t,e=window.setTimeout(f,Math.max(0,h-performance.now()))
        },f=()=>{
          if((n+=1)<t.length){
            let e=m(n);
            return((e,t)=>{
              let r=c.current;
              if(!r)return;
              let n=Math.min(420,.9*t),a=r.lastElementChild;
              null==a||a.animate({
                opacity:0,filter:"blur(6px)",transform:"translate3d(0, -0.55em, 0)"
              },{
                duration:n,easing:s,fill:"forwards"
              }).finished.then(()=>a.remove(),()=>{
                
              });
              let i=document.createElement("span");
              i.textContent=e,r.append(i),i.animate({
                opacity:[0,1],filter:["blur(6px)","blur(0)"],transform:["translate3d(0, 0.55em, 0)","none"]
              },{
                duration:n,easing:s
              })
            })(t[n],e),d.current&&(d.current.textContent=(0,i.wl)(n+1)),p(e)
          }r.dataset.found="",e=window.setTimeout(()=>{
            r.dataset.open="",e=window.setTimeout(()=>l(!0),900)
          },1500)
        };
        return p(m(0)),()=>window.clearTimeout(e)
      },[t]),r||!t.length)return null;
      let u="".concat((t.reduce((e,t)=>e+t.length,0)/t.length*.5).toFixed(2),"em");
      return(0,n.jsxs)("div",{
        ref:o,className:"pre",role:"status","aria-label":"Loading","data-lenis-prevent":!0,children:[(0,n.jsx)("div",{
          "aria-hidden":!0,className:"pre-half pre-half-top"
        }),(0,n.jsx)("div",{
          "aria-hidden":!0,className:"pre-half pre-half-bottom"
        }),(0,n.jsxs)("div",{
          "aria-hidden":!0,className:"pre-stage",children:[(0,n.jsxs)("p",{
            className:"pre-ask",children:[(0,n.jsx)("span",{
              className:"pre-lead",children:"Need a guy for"
            }),(0,n.jsx)("span",{
              ref:c,className:"pre-slot",style:{
                width:u
              },children:(0,n.jsx)("span",{
                children:t[0]
              })
            })]
          }),(0,n.jsxs)("p",{
            className:"pre-found",children:["You found ",(0,n.jsx)("span",{
              className:"pre-him",children:"him."
            })]
          })]
        }),(0,n.jsxs)("p",{
          "aria-hidden":!0,className:"pre-count text-meta tabular-nums",children:["(",(0,n.jsx)("span",{
            ref:d,children:"01"
          }),"/",(0,i.wl)(t.length),")"]
        }),(0,n.jsx)("noscript",{
          children:(0,n.jsx)("style",{
            children:".pre{display:none}html{overflow:auto!important}.hero-section *,.hero-mark-rail *{animation-play-state:running!important}"
          })
        })]
      })
    }
  },26330:(e,t,r)=>{
    "use strict";
    r.d(t,{
      Nav:()=>y
    });
    var n=r(95155),a=r(34220),i=r(611),s=r(26497),l=r(15239),o=r(20063),c=r(12115),d=r(50951),u=r(92863),m=r(66179),h=r(32539),p=r(64269),f=r(95102),x=r(12267),v=r(24202),w=r(73946),b=r(87944),g=r(53883);
    function y(e){
      let{
        availability:t,links:r,email:l,socials:d,workPreview:u
      }=e,h=(0,o.usePathname)(),{
        openContact:x
      }=(0,f.Y)(),[v,b]=(0,c.useState)(!1),[g,y]=(0,c.useState)(!1),[E,N]=(0,c.useState)("ink"),A=(0,c.useRef)(null),k="/"===h;
      (0,c.useEffect)(()=>{
        if(!k)return y(!1);
        let e=()=>{
          var e,t;
          let r=null!=(t=null==(e=document.getElementById("hero"))?void 0:e.offsetHeight)?t:window.innerHeight;
          y(window.scrollY<r-120)
        };
        return e(),window.addEventListener("scroll",e,{
          passive:!0
        }),window.addEventListener("resize",e,{
          passive:!0
        }),()=>{
          window.removeEventListener("scroll",e),window.removeEventListener("resize",e)
        }
      },[k]),(0,c.useEffect)(()=>{
        let e,t=setTimeout(()=>{
          let t=Array.from(document.querySelectorAll("[data-tone]"));
          if(!t.length)return N("ink");
          let r=new Set;
          e=new IntersectionObserver(e=>{
            var n;
            for(let t of e)t.isIntersecting?r.add(t.target):r.delete(t.target);
            let a=t.filter(e=>r.has(e)).at(-1);
            a&&N(null!=(n=a.dataset.tone)?n:"ink")
          },{
            rootMargin:"0px 0px -94% 0px",threshold:0
          }),t.forEach(t=>e.observe(t))
        },120);
        return()=>{
          clearTimeout(t),null==e||e.disconnect()
        }
      },[h]),(0,c.useEffect)(()=>{
        document.documentElement.dataset.navTone=E
      },[E]);
      let L=(0,c.useRef)(!1),C=(0,c.useCallback)(()=>{
        L.current=!0,b(!1)
      },[]);
      (0,c.useEffect)(()=>{
        if(v||!L.current)return;
        L.current=!1;
        let e=setTimeout(()=>{
          var e;
          return null==(e=A.current)?void 0:e.focus({
            preventScroll:!0
          })
        },0);
        return()=>clearTimeout(e)
      },[v]),(0,c.useEffect)(()=>b(!1),[h]);
      let S="paper"===E;
      return(0,n.jsx)(a.x,{
        reducedMotion:"user",transition:{
          type:"spring",stiffness:260,damping:32,mass:.9
        },children:(0,n.jsx)("header",{
          "data-site-nav":!0,className:"pointer-events-none fixed inset-x-0 top-0 z-[60]",children:(0,n.jsxs)("div",{
            className:"relative flex items-center justify-between px-[var(--margin)] pt-4 sm:pt-5",children:[!k&&(0,n.jsx)(i.m.div,{
              animate:{
                opacity:+!v
              },transition:{
                duration:.35,ease:[.16,1,.3,1]
              },className:(0,p.cn)("pointer-events-auto",v&&"pointer-events-none"),inert:v,children:(0,n.jsx)(w.TLink,{
                href:"/","aria-label":"Anjan Prajapati, home","data-cursor-dot":!0,className:(0,p.cn)("flex h-11 items-center text-[1.5rem] font-medium [--tracking:-0.09em] transition-colors duration-500 sm:h-12 sm:text-[1.75rem]",S?"text-ink":"text-white"),children:"Anjan"
              })
            }),(0,n.jsx)("div",{
              className:"pointer-events-none absolute inset-x-0 top-4 flex justify-center sm:top-5",children:(0,n.jsx)(i.m.div,{
                layout:!0,role:v?"dialog":void 0,"aria-modal":v||void 0,"aria-label":v?"Menu":void 0,id:"site-menu",style:{
                  borderRadius:v?28:16
                },className:(0,p.cn)("pointer-events-auto overflow-hidden text-white backdrop-blur-xl",v?"tone-ink fixed inset-2 z-[70] bg-ink sm:inset-3":"relative h-11 bg-ink/80 ring-1 ring-white/10 sm:h-12"),children:(0,n.jsx)(s.N,{
                  initial:!1,mode:"popLayout",children:v?(0,n.jsx)(j,{
                    links:r,pathname:h,email:l,socials:d,workPreview:u,onClose:C,onContact:()=>{
                      b(!1),setTimeout(x,350)
                    }
                  },"panel"):(0,n.jsxs)(i.m.button,{
                    ref:A,type:"button",layout:"position","aria-expanded":!1,"aria-controls":"site-menu",onClick:()=>b(!0),"data-cursor-morph":!0,initial:{
                      opacity:0
                    },animate:{
                      opacity:1,transition:{
                        delay:.12
                      }
                    },exit:{
                      opacity:0,transition:{
                        duration:.08
                      }
                    },className:"flex h-full items-center gap-4 px-4 sm:gap-6 sm:px-5",children:[(0,n.jsxs)("span",{
                      className:"flex items-center gap-2.5 text-[0.9375rem] font-medium",children:[(0,n.jsx)("span",{
                        className:"grid grid-cols-2 gap-[3px]","aria-hidden":!0,children:[0,1,2,3].map(e=>(0,n.jsx)("span",{
                          className:"size-[4px] rounded-full bg-white"
                        },e))
                      }),"Menu"]
                    }),(0,n.jsxs)("span",{
                      className:"hidden items-center gap-2 whitespace-nowrap text-[0.8125rem] font-light text-white/70 md:flex",children:[t.open&&(0,n.jsxs)("span",{
                        "aria-hidden":!0,className:"relative flex size-1.5",children:[(0,n.jsx)("span",{
                          className:"absolute inset-0 animate-ping rounded-full bg-ember opacity-60 motion-reduce:animate-none"
                        }),(0,n.jsx)("span",{
                          className:"relative size-1.5 rounded-full bg-ember"
                        })]
                      }),t.text]
                    })]
                  },"pill")
                })
              })
            }),(0,n.jsx)(i.m.div,{
              animate:{
                opacity:g||v?0:1,y:g?-28:0
              },transition:{
                duration:.35,ease:[.16,1,.3,1]
              },inert:g||v,className:"pointer-events-auto ml-auto max-sm:hidden",children:(0,n.jsxs)("button",{
                type:"button",onClick:x,className:(0,p.cn)("group flex h-11 items-center gap-1.5 rounded-[16px] px-3.5 text-[0.875rem] font-medium transition-colors duration-500 sm:h-12 sm:gap-2 sm:px-5 sm:text-[0.9375rem]",S?"bg-ink text-white hover:bg-ember":"bg-white text-ink hover:bg-ember hover:text-white"),children:[(0,n.jsxs)("span",{
                  "aria-hidden":!0,className:"relative grid place-items-center",children:[(0,n.jsx)(m.RE,{
                    className:"size-3.5 group-hover:animate-[twinkle_0.7s_var(--ease-expo)]"
                  }),(0,n.jsx)(m.RE,{
                    className:"absolute -right-1.5 -top-1.5 size-2 scale-0 opacity-0 transition-[scale,opacity] duration-300 ease-[var(--ease-expo)] group-hover:scale-100 group-hover:opacity-100 group-hover:delay-150"
                  })]
                }),"Get in touch"]
              })
            })]
          })
        })
      })
    }function j(e){
      var t;
      let{
        links:r,pathname:a,email:s,socials:o,workPreview:m,onClose:f,onContact:y
      }=e,j=(0,c.useRef)(null),[E,N]=(0,c.useState)(null);
      (0,c.useEffect)(()=>{
        var e;
        let t=(0,h.n2)(),r=document.getElementById("site-shell");
        null==r||r.setAttribute("inert","");
        let n=null==(e=j.current)?void 0:e.querySelector("a, button"),a=setTimeout(()=>null==n?void 0:n.focus({
          preventScroll:!0
        }),320),i=e=>{
          if("Escape"===e.key)return f();
          if("Tab"!==e.key||!j.current)return;
          let t=Array.from(j.current.querySelectorAll("a[href], button:not([disabled])"));
          if(!t.length)return;
          let r=t[0],n=t[t.length-1];
          e.shiftKey&&document.activeElement===r?(e.preventDefault(),n.focus()):e.shiftKey||document.activeElement!==n||(e.preventDefault(),r.focus())
        };
        return document.addEventListener("keydown",i),()=>{
          clearTimeout(a),document.removeEventListener("keydown",i),null==r||r.removeAttribute("inert"),t()
        }
      },[f]);
      let A=null!==E?(e=>{
        var t;
        let a=null==(t=r[e])?void 0:t.href;
        return"/work"===a&&m?{
          frame:"aspect-[4/3] w-[min(380px,30vw)] bg-ink",node:(0,n.jsx)(u.Y,{
            media:m.media,title:m.title,accent:m.accent,sizes:"380px"
          })
        }:"/about"===a?{
          frame:"aspect-[1400/1985] w-[min(280px,22vw)] -rotate-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]",node:(0,n.jsx)(l.default,{
            src:g.A,alt:"",fill:!0,sizes:"280px",className:"object-cover"
          })
        }:"/contact"===a?{
          frame:"aspect-auto w-auto overflow-visible rounded-none",node:(0,n.jsx)(x.A,{
            className:"-rotate-6 text-[clamp(0.8rem,1vw,1rem)]"
          })
        }:{
          frame:"aspect-square w-[min(190px,16vw)]",node:(0,n.jsx)(l.default,{
            src:b.default,alt:"",fill:!0,sizes:"190px",className:"object-cover object-[50%_62%]"
          })
        }
      })(E):null;
      return(0,n.jsxs)(i.m.div,{
        ref:j,initial:{
          opacity:0
        },animate:{
          opacity:1,transition:{
            delay:.22,duration:.3
          }
        },exit:{
          opacity:0,transition:{
            duration:.1
          }
        },className:"relative flex h-full flex-col px-5 pb-6 pt-4 sm:px-10 sm:pb-8 sm:pt-6",children:[(0,n.jsxs)("div",{
          className:"flex items-center justify-between",children:[(0,n.jsx)("span",{
            className:"text-[0.9375rem] font-medium",children:"Menu"
          }),(0,n.jsxs)("button",{
            type:"button",onClick:f,className:"inline-flex h-11 items-center gap-2 rounded-pill bg-white px-5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-ember hover:text-white",children:["Close",(0,n.jsx)("svg",{
              viewBox:"0 0 16 16",className:"size-3.5",stroke:"currentColor",strokeWidth:"1.6",fill:"none","aria-hidden":!0,children:(0,n.jsx)("path",{
                d:"M3 3l10 10M13 3 3 13",strokeLinecap:"round"
              })
            })]
          })]
        }),(0,n.jsx)("nav",{
          "aria-label":"Primary",className:"my-auto py-8",onPointerLeave:()=>N(null),children:(0,n.jsx)("ul",{
            className:"flex flex-col",children:r.map((e,t)=>{
              let r="/"===e.href?"/"===a:a.startsWith(e.href);
              return(0,n.jsx)("li",{
                className:"overflow-hidden",children:(0,n.jsx)(i.m.div,{
                  initial:{
                    y:"105%"
                  },animate:{
                    y:0,transition:{
                      delay:.28+.05*t,type:"spring",stiffness:200,damping:26
                    }
                  },children:(0,n.jsxs)(w.TLink,{
                    href:e.href,onPointerEnter:()=>N(t),onFocus:()=>N(t),"aria-current":r?"page":void 0,"data-cursor":"Go",className:(0,p.cn)("group flex items-baseline gap-4 py-[0.04em] text-[clamp(3.25rem,11vw,9.5rem)] font-medium leading-none transition-opacity duration-300",null!==E&&E!==t&&"opacity-30"),children:[(0,n.jsx)("span",{
                      className:"text-meta mt-3 w-8 shrink-0 self-start text-white/50 sm:mt-5 sm:w-10",children:(0,p.wl)(t+1)
                    }),(0,n.jsx)("span",{
                      className:"transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-3",children:e.label
                    }),r&&(0,n.jsx)("span",{
                      "aria-hidden":!0,className:"size-2.5 self-center rounded-full bg-ember sm:size-3"
                    })]
                  })
                })
              },e.href)
            })
          })
        }),(0,n.jsxs)("div",{
          className:"flex flex-col gap-6 text-[0.9375rem] sm:flex-row sm:items-end sm:justify-between",children:[(0,n.jsxs)("div",{
            className:"flex flex-col gap-1",children:[(0,n.jsx)("span",{
              className:"text-meta text-white/50",children:"Say hello"
            }),(0,n.jsx)("button",{
              type:"button",onClick:y,className:"w-fit text-left text-[1.25rem] underline decoration-white/20 underline-offset-4 hover:decoration-ember",children:s
            })]
          }),(0,n.jsx)("ul",{
            className:"flex flex-wrap gap-x-6 gap-y-2 text-white/70",children:o.map(e=>(0,n.jsx)("li",{
              children:(0,n.jsx)("a",{
                href:e.url,target:"_blank",rel:"noopener noreferrer",className:"transition-colors hover:text-ember",children:e.label
              })
            },e.label))
          }),(0,n.jsx)(v.LocalTime,{
            className:"text-white/50 sm:text-right"
          })]
        }),(0,n.jsx)(d.d,{
          containerRef:j,visible:!!A,offset:{
            x:40,y:-130
          },className:null==A?void 0:A.frame,children:(0,n.jsx)("div",{
            className:(null==(t=r[null!=E?E:-1])?void 0:t.href)==="/contact"?"relative":"absolute inset-0",children:null==A?void 0:A.node
          },null!=E?E:"none")
        })]
      })
    }
  },28637:(e,t,r)=>{
    "use strict";
    r.d(t,{
      Cursor:()=>s
    });
    var n=r(95155),a=r(12115);
    let i={
      View:"View project",All:"All work"
    };
    function s(){
      let e=(0,a.useRef)(null),t=(0,a.useRef)(null),r=(0,a.useRef)(null);
      return(0,a.useEffect)(()=>{
        let n=window.matchMedia("(hover: hover) and (pointer: fine)"),a=window.matchMedia("(prefers-reduced-motion: reduce)");
        if(!n.matches||a.matches)return;
        let s=e.current,l=t.current,o=r.current,c=document.documentElement,d=-100,u=-100,m=-100,h=-100,p=0,f=!1,x=null,v=0,w=0,b=function(e){
          let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";
          if("morph"!==e&&x)for(let e of(x=null,["--w","--h","--r"]))l.style.removeProperty(e);
          l.dataset.state!==e&&(l.dataset.state=e),o.textContent!==t&&(o.textContent=t)
        },g=(e,t)=>{
          let r="".concat(Math.round(2*t)/2,"px");
          l.style.getPropertyValue(e)!==r&&l.style.setProperty(e,r)
        },y=()=>{
          if(x){
            let e=x.isConnected?x.getBoundingClientRect():null;
            if(!e||!e.width||m<e.left-8||m>e.right+8||h<e.top-8||h>e.bottom+8)b("dot");
            else{
              let t=e.left+e.width/2,r=e.top+e.height/2;
              d+=t-v,u+=r-w,v=t,w=r,d+=(v+(m-v)*.08-d)*.24,u+=(w+(h-w)*.08-u)*.24,g("--w",e.width+12),g("--h",e.height+12)
            }
          }if("label"===l.dataset.state){
            let e=m>window.innerWidth-240;
            e!=="flip"in l.dataset&&(e?l.dataset.flip="":delete l.dataset.flip)
          }x||(d+=(m-d)*.24,u+=(h-u)*.24),s.style.transform="translate3d(".concat(d,"px, ").concat(u,"px, 0)"),p=requestAnimationFrame(y)
        },j=e=>{
          "touch"!==e.pointerType&&(m=e.clientX,h=e.clientY,f||(f=!0,d=m,u=h,c.classList.add("has-cursor"),s.style.opacity="1",p=requestAnimationFrame(y)))
        },E=e=>{
          var t;
          let r=e.target;
          if(!(null==r?void 0:r.closest))return;
          if(r.closest("[data-native-cursor]"))return b("off");
          if(r.closest("input, textarea, select, [contenteditable], [data-cursor-dot]"))return b("dot");
          let n=r.closest("a, button, [role='button'], [data-cursor-morph]");
          if(n&&!n.matches(":disabled")&&(e=>{
            if(e.hasAttribute("data-cursor-morph"))return!0;
            let t=e.getBoundingClientRect();
            if(t.height>96||t.width>520)return!1;
            let r=getComputedStyle(e),n=!/^(transparent|rgba\(0, 0, 0, 0\))$/.test(r.backgroundColor),a=parseFloat(r.borderTopWidth)>0&&parseFloat(r.borderLeftWidth)>0;
            return n||a
          })(n))return n===x?void 0:(e=>{
            let t=e.getBoundingClientRect();
            x=e,v=t.left+t.width/2,w=t.top+t.height/2,g("--r",((e,t)=>{
              let r=e=>{
                let r=getComputedStyle(e).borderTopLeftRadius;
                return r.endsWith("%")?parseFloat(r)/100*Math.min(t.width,t.height):parseFloat(r)||0
              };
              return Math.min(r(e)||(e.parentElement?r(e.parentElement):0)||8,t.height/2)+6
            })(e,t)),b("morph")
          })(n);
          let a=r.closest("[data-cursor]");
          return(null==a?void 0:a.dataset.cursor)?b("label",null!=(t=i[a.dataset.cursor])?t:a.dataset.cursor):r.closest("a, button, [role='button'], summary, label")?b("link"):void b("dot")
        },N=()=>l.dataset.pressed="1",A=()=>delete l.dataset.pressed,k=()=>s.style.opacity="0",L=()=>f&&(s.style.opacity="1"),C=()=>{
          try{
            s.hidePopover()
          }catch(e){
            
          }
        },S=()=>{
          C();
          try{
            s.showPopover()
          }catch(e){
            
          }
        };
        return window.addEventListener("cursor:raise",S),window.addEventListener("cursor:lower",C),window.addEventListener("pointermove",j,{
          passive:!0
        }),document.addEventListener("pointerover",E,{
          passive:!0
        }),window.addEventListener("pointerdown",N,{
          passive:!0
        }),window.addEventListener("pointerup",A,{
          passive:!0
        }),document.documentElement.addEventListener("pointerleave",k),document.documentElement.addEventListener("pointerenter",L),()=>{
          cancelAnimationFrame(p),window.removeEventListener("cursor:raise",S),window.removeEventListener("cursor:lower",C),C(),c.classList.remove("has-cursor"),window.removeEventListener("pointermove",j),document.removeEventListener("pointerover",E),window.removeEventListener("pointerdown",N),window.removeEventListener("pointerup",A),document.documentElement.removeEventListener("pointerleave",k),document.documentElement.removeEventListener("pointerenter",L)
        }
      },[]),(0,n.jsx)("div",{
        ref:e,popover:"manual","aria-hidden":!0,className:"cursor-root pointer-events-none fixed left-0 top-0 z-[300] opacity-0 transition-opacity duration-300",children:(0,n.jsxs)("div",{
          ref:t,"data-state":"dot",className:"cursor-disc",children:[(0,n.jsx)("svg",{
            viewBox:"0 0 16 16",className:"cursor-arrow",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:(0,n.jsx)("path",{
              d:"M4.5 11.5 11.5 4.5M5.5 4.5h6v6"
            })
          }),(0,n.jsx)("span",{
            ref:r
          })]
        })
      })
    }
  },33763:(e,t,r)=>{
    "use strict";
    r.d(t,{
      a:()=>i,n:()=>s
    });
    var n=r(12115);
    let a=null;
    function i(){
      return null!=a||(a=Promise.all([Promise.all([r.e(5592),r.e(7605)]).then(r.bind(r,47605)),r.e(5580).then(r.bind(r,55580))]).then(e=>{
        let[t,r]=e;
        return t.gsap.registerPlugin(r.ScrollTrigger),{
          gsap:t.gsap,ScrollTrigger:r.ScrollTrigger
        }
      })),a
    }function s(e,t){
      let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];
      (0,n.useEffect)(()=>{
        let r,n=!1;
        return i().then(a=>{
          let i=e.current;
          !n&&i&&(r=a.gsap.matchMedia(i)).add({
            motion:"(prefers-reduced-motion: no-preference)",reduce:"(prefers-reduced-motion: reduce)",desktop:"(min-width: 900px)",mobile:"(max-width: 899.98px)"
          },e=>t(a,e.conditions,i))
        }),()=>{
          n=!0,null==r||r.revert()
        }
      },r)
    }
  },46062:(e,t,r)=>{
    "use strict";
    r.d(t,{
      BackToTop:()=>i
    });
    var n=r(95155),a=r(32539);
    function i(){
      return(0,n.jsx)("button",{
        type:"button",className:"transition-colors hover:text-ember",onClick:()=>{
          let e=(0,a.Ey)();
          e?e.scrollTo(0,{
            duration:1.6
          }):window.scrollTo({
            top:0,behavior:"smooth"
          })
        },children:"Back to top ↑"
      })
    }
  },50951:(e,t,r)=>{
    "use strict";
    r.d(t,{
      d:()=>u
    });
    var n=r(95155),a=r(53350),i=r(97864),s=r(611),l=r(26497),o=r(12115),c=r(17012),d=r(64269);
    function u(e){
      let{
        containerRef:t,visible:r,children:u,className:m,offset:h={
          x:28,y:-60
        }
      }=e,p=(0,c.HH)(),f=(0,a.d)(0),x=(0,a.d)(0),v=(0,i.z)(f,{
        stiffness:260,damping:28,mass:.6
      }),w=(0,i.z)(x,{
        stiffness:260,damping:28,mass:.6
      });
      return((0,o.useEffect)(()=>{
        let e=t.current;
        if(!e||!p)return;
        let r=t=>{
          let r=e.getBoundingClientRect();
          f.set(t.clientX-r.left+h.x),x.set(t.clientY-r.top+h.y)
        };
        return e.addEventListener("pointermove",r,{
          passive:!0
        }),()=>e.removeEventListener("pointermove",r)
      },[t,p,h.x,h.y,f,x]),p)?(0,n.jsx)(s.m.div,{
        "aria-hidden":!0,className:"pointer-events-none absolute left-0 top-0 z-20",style:{
          x:v,y:w
        },children:(0,n.jsx)(l.N,{
          mode:"popLayout",children:r&&(0,n.jsx)(s.m.div,{
            initial:{
              opacity:0,scale:.86,rotate:-3
            },animate:{
              opacity:1,scale:1,rotate:0
            },exit:{
              opacity:0,scale:.9
            },transition:{
              duration:.28,ease:[.16,1,.3,1]
            },className:(0,d.cn)("relative aspect-[4/5] w-[min(240px,22vw)] overflow-hidden rounded-tile",m),children:u
          })
        })
      }):null
    }
  },53883:(e,t,r)=>{
    "use strict";
    r.d(t,{
      A:()=>n
    });
    let n={
      src:"/_next/static/media/anjan-card.d1f0a3aa.png",height:1985,width:1400,blurDataURL:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAYAAADaxo44AAAAzklEQVR4ATSLPUtCYRhAz/vcDwppLWoIamlqqKEtWlsbG6WtqQiai4aoxn5A1FQN/YGQihYHLyIiOriIoKjwvl64oILXRx0cDmc5R/qup9Z2dO4FznZVBEUHI9TGeI02QbmO/19EwstHMhcPZLOn/L7ewPUT3D4jk9qsaLc42N7g7OWbQ1tkNElnx7JgVjzOj/f4uToh2tonE/qIWQ0wmyHDcUquVCVd8wjWl5DdcoWdXIEoH3H318R/+8R8vSPOOVSVo/sPRAxxHJMkCVMAAAD//+/OXZ4AAAAGSURBVAMAUmpXix22c4oAAAAASUVORK5CYII=",blurWidth:6,blurHeight:8
    }
  },66753:(e,t,r)=>{
    "use strict";
    r.d(t,{
      SmoothScroll:()=>o
    });
    var n=r(20063),a=r(12115),i=r(33763),s=r(32539);
    let l="site:route";
    function o(){
      let e=(0,n.usePathname)(),t=(0,a.useRef)(!0);
      return(0,a.useEffect)(()=>{
        if(t.current)return void(t.current=!1);
        window.dispatchEvent(new Event(l))
      },[e]),(0,a.useEffect)(()=>{
        let e;
        if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
        let t=!1;
        return(async()=>{
          var n;
          let[{
            default:a
          },{
            gsap:o,ScrollTrigger:c
          }]=await Promise.all([r.e(2691).then(r.bind(r,92691)),(0,i.a)()]);
          if(t)return;
          let d=new a({
            lerp:.1,wheelMultiplier:.95,autoRaf:!1
          });
          (0,s.yx)(d),d.on("scroll",c.update);
          let u=e=>d.raf(1e3*e);
          o.ticker.add(u),o.ticker.lagSmoothing(0);
          let m=()=>{
            c.sort(),c.refresh()
          };
          window.addEventListener("load",m,{
            once:!0
          }),null==(n=document.fonts)||n.ready.then(m);
          let h=document.documentElement.scrollHeight,p=0,f=new ResizeObserver(()=>{
            clearTimeout(p),p=window.setTimeout(()=>{
              let e=document.documentElement.scrollHeight;
              e!==h&&(h=e,m())
            },120)
          });
          f.observe(document.body);
          let x=()=>{
            h=-1,clearTimeout(p),p=window.setTimeout(()=>{
              h=document.documentElement.scrollHeight,m()
            },120)
          };
          window.addEventListener(l,x),e=()=>{
            o.ticker.remove(u),d.destroy(),(0,s.yx)(null),window.removeEventListener("load",m),window.removeEventListener(l,x),clearTimeout(p),f.disconnect()
          }
        })(),()=>{
          t=!0,null==e||e()
        }
      },[]),null
    }
  },70647:(e,t,r)=>{
    Promise.resolve().then(r.bind(r,46062)),Promise.resolve().then(r.bind(r,95102)),Promise.resolve().then(r.bind(r,28637)),Promise.resolve().then(r.bind(r,24202)),Promise.resolve().then(r.bind(r,74936)),Promise.resolve().then(r.bind(r,26330)),Promise.resolve().then(r.bind(r,24351)),Promise.resolve().then(r.bind(r,66753)),Promise.resolve().then(r.bind(r,77659)),Promise.resolve().then(r.bind(r,73946)),Promise.resolve().then(r.bind(r,76450))
  },74936:(e,t,r)=>{
    "use strict";
    r.d(t,{
      MotionProvider:()=>d
    });
    var n=r(95155),a=r(12115),i=r(64209),s=r(1659);
    function l(e){
      let{
        children:t,features:r,strict:l=!1
      }=e,[,c]=(0,a.useState)(!o(r)),d=(0,a.useRef)(void 0);
      if(!o(r)){
        let{
          renderer:e,...t
        }=r;
        d.current=e,(0,s.Y)(t)
      }return(0,a.useEffect)(()=>{
        o(r)&&r().then(e=>{
          let{
            renderer:t,...r
          }=e;
          (0,s.Y)(r),d.current=t,c(!0)
        })
      },[]),(0,n.jsx)(i.Y.Provider,{
        value:{
          renderer:d.current,strict:l
        },children:t
      })
    }function o(e){
      return"function"==typeof e
    }let c=()=>r.e(4473).then(r.bind(r,4473)).then(e=>e.default);
    function d(e){
      let{
        children:t
      }=e;
      return(0,n.jsx)(l,{
        features:c,strict:!0,children:t
      })
    }
  },76450:(e,t,r)=>{
    "use strict";
    r.d(t,{
      Typewriter:()=>i
    });
    var n=r(95155),a=r(12115);
    function i(e){
      let{
        text:t,className:r,step:i=70
      }=e,s=(0,a.useRef)(null),[l,o]=(0,a.useState)(-1),c=Array.from(t),d=c.length;
      (0,a.useEffect)(()=>{
        let e,t=s.current;
        if(!t)return;
        let r=t=>{
          if(o(t),t>=d)return;
          let n=c[t-1],a=0===t?650:" "===n?2.2*i:n&&RegExp("[^\\p{L}\\p{N}]","u").test(n)?3*i:i;
          e=window.setTimeout(()=>r(t+1),a*(.65+.7*Math.random()))
        };
        if("undefined"==typeof IntersectionObserver)return e=window.setTimeout(()=>r(0),0),()=>window.clearTimeout(e);
        let n=new IntersectionObserver(e=>{
          let[t]=e;
          (null==t?void 0:t.isIntersecting)&&(n.disconnect(),r(0))
        },{
          threshold:1
        });
        return n.observe(t),()=>{
          n.disconnect(),window.clearTimeout(e)
        }
      },[t,i]);
      let u=(e,t)=>(0,n.jsx)("span",{
        className:"tw","data-on":t<l?"":void 0,children:e
      },t);
      return(0,n.jsxs)("span",{
        ref:s,className:r,"data-tw":l<0?"idle":0===l?"wait":l<d?"typing":"done",children:[(0,n.jsx)("span",{
          className:"sr-only",children:t
        }),(0,n.jsxs)("span",{
          "aria-hidden":!0,children:[c.slice(0,Math.max(l,0)).map(u),l>=0&&(0,n.jsx)("span",{
            className:"tw-caret"
          }),c.slice(Math.max(l,0)).map((e,t)=>u(e,t+Math.max(l,0)))]
        })]
      })
    }
  },77659:(e,t,r)=>{
    "use strict";
    r.d(t,{
      BitField:()=>C,BitHud:()=>S
    });
    var n=r(95155),a=r(20063),i=r(12115);
    let s=Array.from("hi",e=>e.charCodeAt(0).toString(2).padStart(8,"0")).join(""),l=[{
      path:"/",label:"Home",count:7
    },{
      path:"/work",label:"Work",count:3
    },{
      path:"/about",label:"About",count:4
    },{
      path:"/contact",label:"Contact",count:2
    }],o=l.map((e,t)=>({
      ...e,start:l.slice(0,t).reduce((e,t)=>e+t.count,0)
    })),c="stray-bits",d=new Set,u=null,m=()=>{
      if(null===u)try{
        var e;
        u=null!=(e=localStorage.getItem(c))?e:""
      }catch(e){
        u=""
      }return u
    },h=e=>{
      u=e.join(",");
      try{
        localStorage.setItem(c,u)
      }catch(e){
        
      }d.forEach(e=>e())
    },p=e=>new Set(e?e.split(",").map(Number).filter(e=>e>=0&&e<s.length):[]),f=e=>(d.add(e),()=>void d.delete(e));
    function x(){
      let e=(0,i.useSyncExternalStore)(f,m,()=>"");
      return(0,i.useMemo)(()=>p(e),[e])
    }function v(e){
      let t=p(m());
      t.has(e)||h([...t.add(e)].sort((e,t)=>e-t))
    }let w=()=>h([]),b="stray-bits-off",g=null,y=()=>{
      if(null===g)try{
        g="1"===localStorage.getItem(b)
      }catch(e){
        g=!1
      }return g
    },j=()=>(0,i.useSyncExternalStore)(f,y,()=>!1);
    function E(e){
      g=e;
      try{
        e?localStorage.setItem(b,"1"):localStorage.removeItem(b)
      }catch(e){
        
      }d.forEach(e=>e())
    }var N=r(64269),A=r(95102),k=r(73946);
    let L=(e,t)=>{
      let r=43758.5453*Math.sin((e+1)*12.9898+78.233*t);
      return r-Math.floor(r)
    };
    function C(){
      let e=(0,a.usePathname)(),t=x(),r=(0,i.useRef)(null),[l,c]=(0,i.useState)([]),d=j()?void 0:o.find(t=>t.path===e);
      return(0,i.useEffect)(()=>{
        var e;
        let t=null==(e=r.current)?void 0:e.parentElement;
        if(!d||!t)return c([]);
        let n=new ResizeObserver(()=>{
          var e,r;
          let n=Math.max(160,null!=(r=null==(e=document.getElementById("hero"))?void 0:e.offsetHeight)?r:0),a=t.offsetHeight-96-n;
          if(a<=0)return c([]);
          c(Array.from({
            length:d.count
          },(e,t)=>{
            let r=d.start+t,i=n+(t+.2+.6*L(r,1))/d.count*a,s=r%2?92+5*L(r,2):3+5*L(r,2);
            return{
              i:r,top:Math.round(i),x:s
            }
          }))
        });
        return n.observe(t),()=>n.disconnect()
      },[d]),(0,n.jsx)("div",{
        ref:r,className:"stray-field",children:l.filter(e=>!t.has(e.i)).map(e=>(0,n.jsx)("button",{
          type:"button",className:"stray-bit","data-native-cursor":!0,"data-side":e.i%2?"right":"left","aria-label":"Catch a stray bit",style:{
            top:e.top,left:"clamp(24px, ".concat(e.x.toFixed(2),"%, calc(100% - 24px))"),"--d":"".concat((-(3*L(e.i,3))).toFixed(2),"s")
          },onClick:t=>((e,t)=>{
            let r=document.getElementById("stray-hud"),n=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if(!r||n||!e.animate)return v(t);
            let a=e.getBoundingClientRect(),i=r.getBoundingClientRect(),s=i.left+i.width/2-(a.left+a.width/2),l=i.top+i.height/2-(a.top+a.height/2);
            e.disabled=!0;
            let o=e.animate([{
              transform:"translate(-50%, -50%) scale(1)"
            },{
              transform:"translate(calc(-50% + ".concat(s,"px), calc(-50% + ").concat(l,"px)) scale(0.4)"),opacity:.4
            }],{
              duration:560,easing:"cubic-bezier(0.32, 0.72, 0, 1)",fill:"forwards"
            });
            o.onfinish=o.oncancel=()=>v(t)
          })(t.currentTarget,e.i),children:(0,n.jsx)("span",{
            "aria-hidden":!0,children:s[e.i]
          })
        },e.i))
      })
    }function S(){
      let e=(0,a.usePathname)(),t=x(),{
        openContact:r
      }=(0,A.Y)(),l=j(),c=(0,i.useRef)(null),[d,u]=(0,i.useState)(!1),[m,h]=(0,i.useState)("/"===e),p=s.length,f=t.size>=p;
      (0,i.useEffect)(()=>{
        if("/"!==e)return h(!1);
        let t=()=>{
          var e,t;
          let r=null!=(t=null==(e=document.getElementById("hero"))?void 0:e.offsetHeight)?t:window.innerHeight;
          h(window.scrollY<.6*r)
        };
        return t(),window.addEventListener("scroll",t,{
          passive:!0
        }),window.addEventListener("resize",t,{
          passive:!0
        }),()=>{
          window.removeEventListener("scroll",t),window.removeEventListener("resize",t)
        }
      },[e]),(0,i.useEffect)(()=>u(!1),[e]);
      let v=(0,i.useRef)(t.size);
      return(0,i.useEffect)(()=>{
        t.size===p&&v.current===p-1&&u(!0),v.current=t.size
      },[t.size,p]),(0,i.useEffect)(()=>{
        if(!d)return;
        let e=e=>"Escape"===e.key&&u(!1),t=e=>{
          var t,r;
          let n=e.target;
          (null==(t=c.current)?void 0:t.contains(n))||(null==n||null==(r=n.closest)?void 0:r.call(n,".stray-bit"))||u(!1)
        };
        return window.addEventListener("keydown",e),window.addEventListener("pointerdown",t),()=>{
          window.removeEventListener("keydown",e),window.removeEventListener("pointerdown",t)
        }
      },[d]),(0,n.jsxs)("div",{
        ref:c,inert:m,className:(0,N.cn)("fixed bottom-4 left-[var(--margin)] z-[58] text-white transition-[opacity,translate] duration-500 ease-[var(--ease-expo)] sm:bottom-5",m&&"pointer-events-none translate-y-3 opacity-0"),children:[d&&!l&&(0,n.jsxs)("div",{
          id:"stray-panel",role:"group","aria-label":"Stray bits",className:"stray-panel absolute bottom-full left-0 mb-2 w-[min(19rem,calc(100vw-2*var(--margin)))] rounded-[16px] border border-white/12 bg-ink/90 p-4 backdrop-blur-xl",children:[(0,n.jsxs)("div",{
            className:"flex items-center justify-between gap-4",children:[(0,n.jsx)("p",{
              className:"text-meta uppercase text-ember",children:"Stray bits"
            }),(0,n.jsx)("button",{
              type:"button",className:"-my-1 -mr-1.5 h-6 rounded-pill border border-white/15 px-2 font-mono text-[0.625rem] uppercase text-white/60 transition-colors [--tracking:0.04em] hover:border-white/40 hover:text-white",onClick:()=>{
                u(!1),E(!0)
              },children:"Turn off"
            })]
          }),(0,n.jsx)("p",{
            className:"mt-3 text-[0.875rem] leading-[1.4] text-white/70",children:f?"Every bit is back where it belongs. They were spelling something the whole time.":"".concat(p," bits slipped out of the hero and scattered across the site. Catch them all to decode the message.")
          }),(0,n.jsx)("div",{
            className:"mt-4 grid gap-1.5 font-mono text-[0.9375rem] [--tracking:0.12em]",children:Array.from("hi",(e,r)=>(0,n.jsxs)("p",{
              className:"flex items-center justify-between",children:[(0,n.jsx)("span",{
                children:Array.from({
                  length:8
                },(e,a)=>{
                  let i=8*r+a;
                  return(0,n.jsx)("span",{
                    className:t.has(i)?"text-white":"text-white/25",children:t.has(i)?s[i]:"\xb7"
                  },a)
                })
              }),(0,n.jsx)("span",{
                className:f?"text-ember":"text-white/25",children:f?e:"?"
              })]
            },r))
          }),f?(0,n.jsxs)("div",{
            className:"mt-4 flex items-center gap-2",children:[(0,n.jsx)("button",{
              type:"button",className:"inline-flex h-9 items-center rounded-pill bg-white px-4 text-[0.875rem] font-medium text-ink transition-colors hover:bg-ember hover:text-white",onClick:()=>{
                u(!1),r()
              },children:"Say hi back"
            }),(0,n.jsx)("button",{
              type:"button",className:"h-9 px-2 text-[0.875rem] text-white/60 transition-colors hover:text-white",onClick:w,children:"Play again"
            })]
          }):(0,n.jsx)("ul",{
            className:"mt-4 border-t border-white/12 pt-2 text-[0.875rem]",children:o.map(r=>{
              let a=Array.from({
                length:r.count
              },(e,t)=>r.start+t).filter(e=>t.has(e)).length;
              return(0,n.jsx)("li",{
                children:(0,n.jsxs)(k.TLink,{
                  href:r.path,"aria-current":r.path===e?"page":void 0,className:(0,N.cn)("flex h-8 items-center justify-between transition-colors hover:text-ember",r.path===e?"text-white":"text-white/60"),children:[(0,n.jsxs)("span",{
                    children:[r.label,r.path===e&&(0,n.jsx)("span",{
                      className:"text-white/60",children:" \xb7 you are here"
                    })]
                  }),(0,n.jsxs)("span",{
                    className:(0,N.cn)("text-meta",a===r.count&&"text-ember"),children:[a,"/",r.count]
                  })]
                })
              },r.path)
            })
          })]
        }),l?(0,n.jsxs)("button",{
          type:"button","aria-label":"Turn the stray bits game back on",title:"Turn the stray bits game back on",className:"text-meta flex h-8 items-center gap-2 rounded-pill border border-white/12 bg-ink/70 px-3 uppercase text-white/50 backdrop-blur-xl transition-colors hover:text-white",onClick:()=>E(!1),children:[(0,n.jsx)("span",{
            "aria-hidden":!0,className:"size-1.5 rounded-full bg-white/30"
          }),"Game off"]
        }):(0,n.jsxs)("button",{
          id:"stray-hud",type:"button","aria-expanded":d,"aria-controls":"stray-panel",className:"text-meta flex h-10 items-center gap-2.5 rounded-pill border border-white/12 bg-ink/80 pl-3 pr-3.5 uppercase backdrop-blur-xl",onClick:()=>u(e=>!e),children:[(0,n.jsx)("span",{
            className:"sr-only",children:"Stray bits: ".concat(t.size," of ").concat(p," caught")
          }),(0,n.jsx)("span",{
            "aria-hidden":!0,className:(0,N.cn)("stray-dot",f&&"stray-dot-done")
          }),0===t.size&&(0,n.jsx)("span",{
            "aria-hidden":!0,className:"max-xs:hidden",children:"Catch the stray bits"
          }),f&&(0,n.jsx)("span",{
            "aria-hidden":!0,children:"Decoded"
          }),(0,n.jsxs)("span",{
            "aria-hidden":!0,className:"stray-count",children:[(0,N.wl)(t.size),(0,n.jsxs)("span",{
              className:"text-white/60",children:["/",p]
            })]
          },t.size)]
        })]
      })
    }
  },87944:(e,t,r)=>{
    "use strict";
    r.r(t),r.d(t,{
      default:()=>n
    });
    let n={
      src:"/_next/static/media/Blue Rim Light Portrait.c4a95cbb.png",height:1024,width:822,blurDataURL:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIBAMAAAAo6JMLAAAAGFBMVEX///////z+/v7y7+7DopOkeGRTRkMYExI2WEtJAAAAKUlEQVR42mNQYmBi5jd5z/zZRYSJ4T0DswLXC6ZHDP8Yw94bMClcZAIAfacI+8aS5MUAAAAASUVORK5CYII=",blurWidth:6,blurHeight:8
    }
  },92863:(e,t,r)=>{
    "use strict";
    r.d(t,{
      Y:()=>s
    });
    var n=r(95155),a=r(15239),i=r(64269);
    function s(e){
      let{
        media:t,title:r,index:s,accent:o="#E8363C",sizes:c="100vw",priority:d=!1,numeral:u=!1,shift:m=0,className:h
      }=e;
      return(null==t?void 0:t.kind)==="video"?(0,n.jsx)("video",{
        className:(0,i.cn)("absolute inset-0 h-full w-full object-cover",h),src:t.url,"aria-label":t.alt,muted:!0,loop:!0,playsInline:!0,autoPlay:!0,preload:"metadata"
      }):t?(0,n.jsx)(a.default,{
        src:t.url,alt:t.alt,fill:!0,sizes:c,priority:d,placeholder:t.blurDataURL?"blur":"empty",blurDataURL:t.blurDataURL,className:(0,i.cn)("object-cover",h)
      }):(0,n.jsx)(l,{
        title:r,index:s,accent:o,numeral:u,shift:m,className:h
      })
    }function l(e){
      let{
        title:t,index:r=0,accent:a,numeral:s,shift:l,className:o
      }=e,c=[["16%","6%","92%","104%"],["84%","4%","8%","100%"],["50%","-6%","100%","72%"],["10%","96%","88%","-4%"]][(r+l)%4];
      return(0,n.jsx)("div",{
        role:"img","aria-label":"".concat(t," cover placeholder"),className:(0,i.cn)("grain absolute inset-0 overflow-hidden [container-type:inline-size]",o),style:{
          backgroundColor:"#160907",backgroundImage:"radial-gradient(110% 92% at ".concat(c[0]," ").concat(c[1],", ").concat(a," 0%, transparent 68%), radial-gradient(90% 80% at ").concat(c[2]," ").concat(c[3],", var(--color-ember-deep) 0%, transparent 66%)")
        },children:s&&(0,n.jsx)("span",{
          "aria-hidden":!0,className:"absolute bottom-[-0.12em] left-[0.06em] select-none font-medium leading-none text-white/[0.18]",style:{
            "--tracking":"-0.05em",fontSize:"clamp(6rem, 42cqw, 24rem)"
          },children:(0,i.wl)(r+1)
        })
      })
    }
  },95102:(e,t,r)=>{
    "use strict";
    r.d(t,{
      ContactProvider:()=>c,Y:()=>o
    });
    var n=r(95155),a=r(12115),i=r(32539),s=r(12267);
    let l=(0,a.createContext)({
      openContact:()=>{
        
      }
    }),o=()=>(0,a.useContext)(l);
    function c(e){
      let{
        email:t,socials:r,resumeUrl:i,children:s
      }=e,[o,c]=(0,a.useState)(!1),[u,m]=(0,a.useState)(!1),h=(0,a.useCallback)(()=>{
        c(!0),m(!0)
      },[]),p=(0,a.useMemo)(()=>({
        openContact:h
      }),[h]);
      return(0,n.jsxs)(l.Provider,{
        value:p,children:[s,o&&(0,n.jsx)(d,{
          open:u,onClose:()=>m(!1),email:t,socials:r,resumeUrl:i
        })]
      })
    }function d(e){
      let{
        open:t,onClose:r,email:l,socials:o,resumeUrl:c
      }=e,d=(0,a.useRef)(null);
      return(0,a.useEffect)(()=>{
        let e=d.current;
        if(e){
          if(t&&!e.open){
            e.showModal(),window.dispatchEvent(new Event("cursor:raise"));
            let t=(0,i.n2)();
            return()=>{
              t(),window.dispatchEvent(new Event("cursor:lower"))
            }
          }!t&&e.open&&e.close()
        }
      },[t]),(0,n.jsx)("dialog",{
        ref:d,"aria-labelledby":"contact-title",onClose:r,onClick:e=>{
          e.target===d.current&&r()
        },className:"tone-ink m-auto max-h-[92dvh] w-[min(520px,calc(100vw-24px))] overflow-y-auto overscroll-contain rounded-card border border-line p-0 text-fg backdrop:bg-black/60 backdrop:backdrop-blur-sm open:animate-[dialog-in_0.5s_var(--ease-expo)]","data-lenis-prevent":!0,children:(0,n.jsxs)("div",{
          className:"p-6 sm:p-10",children:[(0,n.jsxs)("div",{
            className:"flex items-start justify-between gap-6",children:[(0,n.jsx)("h2",{
              id:"contact-title",className:"text-h2",children:"Let's talk."
            }),(0,n.jsx)("button",{
              type:"button",onClick:r,"aria-label":"Close",className:"grid size-11 shrink-0 place-items-center rounded-pill border border-line transition-colors hover:bg-fg hover:text-bg",children:(0,n.jsx)("svg",{
                viewBox:"0 0 16 16",className:"size-4",stroke:"currentColor",strokeWidth:"1.5",fill:"none","aria-hidden":!0,children:(0,n.jsx)("path",{
                  d:"M3 3l10 10M13 3 3 13",strokeLinecap:"round"
                })
              })
            })]
          }),(0,n.jsx)("p",{
            className:"mt-4 max-w-[46ch] text-muted",children:"Pick a key to find me."
          }),(0,n.jsx)("div",{
            className:"mt-8 flex justify-center pb-2 pr-[1.2em]",onClick:e=>{
              e.target.closest("a, .keypad-knob")&&r()
            },children:(0,n.jsx)(s.Keypad,{
              socials:o,email:l,resumeUrl:c
            })
          })]
        })
      })
    }
  }
},e=>{
  e.O(0,[4909,2619,3305,7267,2014,8441,1255,7358],()=>e(e.s=70647)),_N_E=e.O()
}]);
