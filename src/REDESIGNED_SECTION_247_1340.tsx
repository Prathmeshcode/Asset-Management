        <div className="bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 border-b border-teal-100 px-6 py-5 sticky top-0 z-10 backdrop-blur-sm">
          {/* Elegant Header Card */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 p-5 mb-4">
            <div className="flex items-center justify-between gap-4">
              {/* Property Information with Icons */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-md">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-teal-600 font-semibold">Property</span>
                    <span className="font-semibold text-gray-900">{propertyInfo.propertyName}</span>
                  </div>
                  <div className="h-10 w-px bg-gradient-to-b from-transparent via-teal-200 to-transparent" />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-cyan-600 font-semibold">Floor</span>
                    <span className="font-semibold text-gray-900">{propertyInfo.floorNumber}</span>
                  </div>
                  <div className="h-10 w-px bg-gradient-to-b from-transparent via-cyan-200 to-transparent" />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-blue-600 font-semibold">Zone</span>
                    <span className="font-semibold text-gray-900">{propertyInfo.zone}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 px-6 h-10 rounded-xl font-semibold transition-all duration-200 hover:shadow-md"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    // Validation
                    const errors = [];

                    if (!formData.renterDetails?.renterName?.trim()) {
                      errors.push("Renter Name is required");
                    }

                    if (!formData.renterDetails?.rentAmount || parseFloat(formData.renterDetails.rentAmount) <= 0) {
                      errors.push("Rent Amount must be greater than 0");
                    }

                    if (!formData.renterDetails?.agreementDateFrom) {
                      errors.push("Agreement Start Date is required");
                    }

                    if (!formData.renterDetails?.agreementDateTo) {
                      errors.push("Agreement End Date is required");
                    }

                    if (formData.renterDetails?.agreementDateFrom && formData.renterDetails?.agreementDateTo) {
                      const fromDate = new Date(formData.renterDetails.agreementDateFrom);
                      const toDate = new Date(formData.renterDetails.agreementDateTo);
                      if (toDate <= fromDate) {
                        errors.push("End date must be after start date");
                      }
                    }

                    if (errors.length > 0) {
                      Swal.fire({
                        title: "Validation Error",
                        html: "<ul style='text-align: left; padding-left: 20px;'>" + 
                              errors.map(err => `<li>${err}</li>`).join("") + 
                              "</ul>",
                        icon: "error",
                        confirmButtonText: "OK",
                        confirmButtonColor: "#EF4444",
                      });
                      return;
                    }

                    // Calculate duration
                    const fromDate = new Date(formData.renterDetails.agreementDateFrom);
                    const toDate = new Date(formData.renterDetails.agreementDateTo);
                    let years = toDate.getFullYear() - fromDate.getFullYear();
                    let months = toDate.getMonth() - fromDate.getMonth();
                    let days = toDate.getDate() - fromDate.getDate();

                    if (days < 0) {
                      months--;
                      const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
                      days += prevMonth.getDate();
                    }

                    if (months < 0) {
                      years--;
                      months += 12;
                    }

                    // Calculate annual rent
                    const rentAmount = parseFloat(formData.renterDetails.rentAmount);
                    const frequency = formData.renterDetails.rentFrequency || "Monthly";
                    let annualRent = 0;

                    if (frequency === "Monthly") {
                      annualRent = rentAmount * 12;
                    } else if (frequency === "Quarterly") {
                      annualRent = rentAmount * 4;
                    } else if (frequency === "Half-Yearly") {
                      annualRent = rentAmount * 2;
                    } else if (frequency === "Yearly") {
                      annualRent = rentAmount * 1;
                    }

                    // Prepare renter data (shopName removed)
                    const renterData = {
                      agreementId: formData.renterDetails.agreementId || `AGR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 99999) + 1).padStart(5, "0")}`,
                      renterName: formData.renterDetails.renterName,
                      agreementDateFrom: formData.renterDetails.agreementDateFrom,
                      agreementDateTo: formData.renterDetails.agreementDateTo,
                      duration: `${years}Y ${months}M ${days}D`,
                      agreementType: formData.renterDetails.agreementType || "Yearly",
                      incrementRent: formData.renterDetails.incrementRent || "0.0",
                      rentFrequency: frequency,
                      rentSource: formData.renterDetails.rentSource || "agreement",
                      rentAmount: rentAmount,
                      annualRentTotal: annualRent,
                      addedAt: new Date().toISOString(),
                    };

                    console.log("✅ Renter Agreement Added:", renterData);

                    Swal.fire({
                      html: '<div style="text-align: center; padding: 20px;">🎉 Renter details added successfully!</div>',
                      background: '#D1FAE5',
                      showConfirmButton: false,
                      timer: 2000,
                      timerProgressBar: true,
                      position: 'center',
                      toast: false,
                      backdrop: true,
                      customClass: {
                        popup: 'rounded-xl shadow-2xl',
                        htmlContainer: 'text-green-800 font-semibold text-lg'
                      },
                      showClass: {
                        popup: 'animate__animated animate__fadeIn animate__faster'
                      },
                      hideClass: {
                        popup: 'animate__animated animate__fadeOut animate__faster'
                      }
                    });

                    // Reset form (shopName removed)
                    setFormData((prev: any) => ({
                      ...prev,
                      renterDetails: {
                        agreementId: "",
                        renterName: "",
                        agreementDateFrom: "",
                        agreementDateTo: "",
                        agreementType: "Yearly",
                        incrementRent: "",
                        rentFrequency: "Monthly",
                        rentSource: "agreement",
                        rentAmount: "",
                      },
                    }));

                    onClose();

                    if (onRenterAdd) {
                      onRenterAdd(renterData.renterName, annualRent);
                    }
                  }}
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-8 h-10 rounded-xl shadow-lg font-semibold transition-all duration-200 hover:shadow-xl hover:scale-105"
                >
                  Add Agreement
                </Button>
              </div>
            </div>
          </div>

          {/* Main Form Container */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 p-6 space-y-5">
            
            {/* Section 1: Agreement Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-teal-100">
                <div className="w-1 h-5 bg-gradient-to-b from-teal-500 to-cyan-500 rounded-full"></div>
                <h3 className="font-semibold text-gray-900">Agreement Details</h3>
              </div>
              
              <div className="grid grid-cols-12 gap-4">
                {/* Agreement ID */}
                <div className="col-span-3">
                  <Label className="text-xs font-semibold text-gray-700 mb-2 block">
                    Agreement ID / Reference
                  </Label>
                  <div className="relative group">
                    <Input
                      value={formData.renterDetails?.agreementId || ""}
                      onChange={(e) =>
                        setFormData((prev: any) => ({
                          ...prev,
                          renterDetails: {
                            ...prev.renterDetails,
                            agreementId: e.target.value,
                          },
                        }))
                      }
                      className="h-10 text-sm bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 hover:border-teal-300 transition-all duration-200"
                      placeholder="AGR-2025-00125"
                    />
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-teal-500 to-cyan-500 group-focus-within:w-full transition-all duration-300 rounded-full"></div>
                  </div>
                </div>

                {/* Agreement Duration */}
                <div className="col-span-5">
                  <Label className="text-xs font-semibold text-gray-700 mb-2 block">
                    Agreement Duration (From – To) <span className="text-rose-500">*</span>
                  </Label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1 group">
                      <Input
                        type="date"
                        value={formData.renterDetails?.agreementDateFrom || ""}
                        onChange={(e) =>
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: {
                              ...prev.renterDetails,
                              agreementDateFrom: e.target.value,
                            },
                          }))
                        }
                        className="h-10 text-xs bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 hover:border-teal-300 transition-all pr-10"
                        style={{ colorScheme: "light" }}
                      />
                      <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                    </div>
                    <span className="text-xs text-gray-400 font-medium">to</span>
                    <div className="relative flex-1 group">
                      <Input
                        type="date"
                        value={formData.renterDetails?.agreementDateTo || ""}
                        onChange={(e) =>
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: {
                              ...prev.renterDetails,
                              agreementDateTo: e.target.value,
                            },
                          }))
                        }
                        className="h-10 text-xs bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 hover:border-teal-300 transition-all pr-10"
                        style={{ colorScheme: "light" }}
                      />
                      <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                    </div>
                  </div>
                  {formData.renterDetails?.agreementDateFrom && formData.renterDetails?.agreementDateTo && (() => {
                    const fromDate = new Date(formData.renterDetails.agreementDateFrom);
                    const toDate = new Date(formData.renterDetails.agreementDateTo);
                    if (toDate > fromDate) {
                      let years = toDate.getFullYear() - fromDate.getFullYear();
                      let months = toDate.getMonth() - fromDate.getMonth();
                      let days = toDate.getDate() - fromDate.getDate();
                      if (days < 0) {
                        months--;
                        const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
                        days += prevMonth.getDate();
                      }
                      if (months < 0) {
                        years--;
                        months += 12;
                      }
                      const durationParts = [];
                      if (years > 0) durationParts.push(`${years} Year${years > 1 ? "s" : ""}`);
                      if (months > 0) durationParts.push(`${months} Month${months > 1 ? "s" : ""}`);
                      if (days > 0) durationParts.push(`${days} Day${days > 1 ? "s" : ""}`);
                      return (
                        <div className="mt-2 text-[10px] font-semibold text-teal-700 bg-gradient-to-r from-teal-50 to-cyan-50 px-3 py-1.5 rounded-lg inline-block border border-teal-200">
                          📅 {durationParts.join(" ")} ({years}Y {months}M {days}D)
                        </div>
                      );
                    } else if (toDate <= fromDate) {
                      return (
                        <div className="mt-2 text-[10px] font-semibold text-rose-700 bg-rose-50 px-3 py-1.5 rounded-lg inline-block border border-rose-200">
                          ⚠️ End date must be after start date
                        </div>
                      );
                    }
                    return null;
                  })()}
                </div>

                {/* Agreement Type */}
                <div className="col-span-2">
                  <Label className="text-xs font-semibold text-gray-700 mb-2 block">
                    Agreement Type
                  </Label>
                  <Select
                    value={formData.renterDetails?.agreementType || "Yearly"}
                    onValueChange={(value) =>
                      setFormData((prev: any) => ({
                        ...prev,
                        renterDetails: {
                          ...prev.renterDetails,
                          agreementType: value,
                        },
                      }))
                    }
                  >
                    <SelectTrigger className="h-10 text-xs bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 hover:border-teal-300 transition-all">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yearly">Yearly</SelectItem>
                      <SelectItem value="Half-Yearly">Half-Yearly</SelectItem>
                      <SelectItem value="Quarterly">Quarterly</SelectItem>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Increment % */}
                <div className="col-span-2">
                  <Label className="text-xs font-semibold text-gray-700 mb-2 block">
                    Increment %
                  </Label>
                  <div className="relative group">
                    <Input
                      type="number"
                      min="0"
                      step="0.1"
                      value={formData.renterDetails?.incrementRent || ""}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value === "" || /^\d+\.?\d{0,1}$/.test(value)) {
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: {
                              ...prev.renterDetails,
                              incrementRent: value,
                            },
                          }));
                        }
                      }}
                      className="h-10 text-sm bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 hover:border-teal-300 transition-all"
                      placeholder="0.0"
                    />
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-teal-500 to-cyan-500 group-focus-within:w-full transition-all duration-300 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Renter & Rent Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-cyan-100">
                <div className="w-1 h-5 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
                <h3 className="font-semibold text-gray-900">Renter & Rent Information</h3>
              </div>
              
              <div className="grid grid-cols-12 gap-4">
                {/* Renter Name - Now takes more space since Shop Name is removed */}
                <div className="col-span-4">
                  <Label className="text-xs font-semibold text-gray-700 mb-2 block">
                    Renter Name <span className="text-rose-500">*</span>
                  </Label>
                  <div className="relative group">
                    <Input
                      value={formData.renterDetails?.renterName || ""}
                      onChange={(e) =>
                        setFormData((prev: any) => ({
                          ...prev,
                          renterDetails: {
                            ...prev.renterDetails,
                            renterName: e.target.value,
                          },
                        }))
                      }
                      className="h-10 text-sm bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 hover:border-cyan-300 transition-all"
                      placeholder="Enter renter name"
                    />
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-cyan-500 to-blue-500 group-focus-within:w-full transition-all duration-300 rounded-full"></div>
                  </div>
                </div>

                {/* Rent Frequency */}
                <div className="col-span-3">
                  <Label className="text-xs font-semibold text-gray-700 mb-2 block">
                    Rent Frequency
                  </Label>
                  <Select
                    value={formData.renterDetails?.rentFrequency || "Monthly"}
                    onValueChange={(value) =>
                      setFormData((prev: any) => ({
                        ...prev,
                        renterDetails: {
                          ...prev.renterDetails,
                          rentFrequency: value,
                        },
                      }))
                    }
                  >
                    <SelectTrigger className="h-10 text-xs bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500 hover:border-cyan-300 transition-all">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Quarterly">Quarterly</SelectItem>
                      <SelectItem value="Half-Yearly">Half-Yearly</SelectItem>
                      <SelectItem value="Yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Rent Source - Segmented Control */}
                <div className="col-span-2">
                  <Label className="text-xs font-semibold text-gray-700 mb-2 block">
                    Rent Source
                  </Label>
                  <div className="flex items-center gap-1 h-10 bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-1">
                    <button
                      onClick={() =>
                        setFormData((prev: any) => ({
                          ...prev,
                          renterDetails: {
                            ...prev.renterDetails,
                            rentSource: "agreement",
                          },
                        }))
                      }
                      className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                        (formData.renterDetails?.rentSource || "agreement") === "agreement"
                          ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-md"
                          : "text-gray-600 hover:text-gray-800 hover:bg-white/50"
                      }`}
                    >
                      Agreement
                    </button>
                    <button
                      onClick={() =>
                        setFormData((prev: any) => ({
                          ...prev,
                          renterDetails: {
                            ...prev.renterDetails,
                            rentSource: "survey",
                          },
                        }))
                      }
                      className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                        formData.renterDetails?.rentSource === "survey"
                          ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-md"
                          : "text-gray-600 hover:text-gray-800 hover:bg-white/50"
                      }`}
                    >
                      Survey
                    </button>
                  </div>
                </div>

                {/* Rent Amount */}
                <div className="col-span-3">
                  <Label className="text-xs font-semibold text-gray-700 mb-2 block">
                    Rent Amount <span className="text-rose-500">*</span>
                  </Label>
                  <div className="relative group">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600 text-sm font-bold">₹</span>
                    <Input
                      type="number"
                      min="1"
                      value={formData.renterDetails?.rentAmount || ""}
                      onChange={(e) => {
                        const value = parseFloat(e.target.value);
                        if (e.target.value === "" || value > 0) {
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: {
                              ...prev.renterDetails,
                              rentAmount: e.target.value,
                            },
                          }));
                        }
                      }}
                      className="h-10 text-sm bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 hover:border-cyan-300 transition-all pl-8"
                      placeholder="Monthly rent"
                    />
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-cyan-500 to-blue-500 group-focus-within:w-full transition-all duration-300 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Section */}
            <div className="bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 border-2 border-teal-100 rounded-xl px-5 py-4 shadow-sm">
              <div className="flex items-center justify-between flex-wrap gap-x-6 gap-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500"></div>
                  <span className="text-xs font-semibold text-gray-600">Current Rent:</span>
                  <span className="font-bold text-gray-900">
                    ₹{formData.renterDetails?.rentAmount ? parseFloat(formData.renterDetails.rentAmount).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}
                  </span>
                </div>

                <div className="h-5 w-px bg-gradient-to-b from-transparent via-teal-300 to-transparent" />

                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                  <span className="text-xs font-semibold text-gray-600">Increment %:</span>
                  <span className={`font-bold ${formData.renterDetails?.incrementRent && parseFloat(formData.renterDetails.incrementRent) > 0 ? "text-emerald-600" : "text-gray-500"}`}>
                    {formData.renterDetails?.incrementRent || "0.0"}%
                  </span>
                </div>

                <div className="h-5 w-px bg-gradient-to-b from-transparent via-cyan-300 to-transparent" />

                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                  <span className="text-xs font-semibold text-gray-600">Type:</span>
                  <span className="font-bold text-gray-900">{formData.renterDetails?.agreementType || "Yearly"}</span>
                </div>

                <div className="h-5 w-px bg-gradient-to-b from-transparent via-blue-300 to-transparent" />

                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"></div>
                  <span className="text-xs font-semibold text-gray-600">Duration:</span>
                  <span className="font-bold text-gray-900">
                    {formData.renterDetails?.agreementDateFrom && formData.renterDetails?.agreementDateTo ? (() => {
                      const fromDate = new Date(formData.renterDetails.agreementDateFrom);
                      const toDate = new Date(formData.renterDetails.agreementDateTo);
                      if (toDate > fromDate) {
                        let years = toDate.getFullYear() - fromDate.getFullYear();
                        let months = toDate.getMonth() - fromDate.getMonth();
                        let days = toDate.getDate() - fromDate.getDate();
                        if (days < 0) {
                          months--;
                          const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
                          days += prevMonth.getDate();
                        }
                        if (months < 0) {
                          years--;
                          months += 12;
                        }
                        return `${fromDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} – ${toDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} | ${years}Y ${months}M ${days}D`;
                      }
                      return "Invalid Range";
                    })() : "Not Set"}
                  </span>
                </div>

                <div className="h-5 w-px bg-gradient-to-b from-transparent via-violet-300 to-transparent" />

                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-purple-500"></div>
                  <span className="text-xs font-semibold text-gray-600">Annual Rent:</span>
                  <span className="font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    ₹{(() => {
                      const rentAmount = parseFloat(formData.renterDetails?.rentAmount || "0");
                      const annualRent = rentAmount * 12;
                      return annualRent.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                    })()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Period-wise Rent Breakdown */}
          {(() => {
            const rentAmount = parseFloat(formData.renterDetails?.rentAmount || "0");
            const frequency = formData.renterDetails?.rentFrequency || "Monthly";
            const incrementPercent = parseFloat(formData.renterDetails?.incrementRent || "0");
            const fromDate = formData.renterDetails?.agreementDateFrom ? new Date(formData.renterDetails.agreementDateFrom) : null;
            const toDate = formData.renterDetails?.agreementDateTo ? new Date(formData.renterDetails.agreementDateTo) : null;

            if (!fromDate || !toDate || toDate <= fromDate || rentAmount <= 0) {
              return null;
            }

            const periods = [];
            let currentDate = new Date(fromDate);
            let periodRent = rentAmount;
            let periodIndex = 0;

            while (currentDate < toDate) {
              let periodName = "";
              let periodEndDate = new Date(currentDate);

              if (frequency === "Yearly") {
                periodName = `Year ${periodIndex + 1}`;
                periodEndDate.setFullYear(periodEndDate.getFullYear() + 1);
              } else if (frequency === "Half-Yearly") {
                const yearNum = Math.floor(periodIndex / 2) + 1;
                const halfNum = (periodIndex % 2) + 1;
                periodName = `H${halfNum} Y${yearNum}`;
                periodEndDate.setMonth(periodEndDate.getMonth() + 6);
              } else if (frequency === "Quarterly") {
                const yearNum = Math.floor(periodIndex / 4) + 1;
                const quarterNum = (periodIndex % 4) + 1;
                periodName = `Q${quarterNum} Y${yearNum}`;
                periodEndDate.setMonth(periodEndDate.getMonth() + 3);
              } else if (frequency === "Monthly") {
                periodName = currentDate.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
                periodEndDate.setMonth(periodEndDate.getMonth() + 1);
              }

              if (periodEndDate > toDate) {
                periodEndDate = new Date(toDate);
              }

              const newRent = periodIndex > 0 ? periodRent * (1 + incrementPercent / 100) : periodRent;

              periods.push({
                name: periodName,
                startDate: new Date(currentDate),
                endDate: new Date(periodEndDate),
                rent: periodIndex === 0 ? rentAmount : periodRent,
                incrementPercent: periodIndex === 0 ? 0 : incrementPercent,
                newRent: newRent,
              });

              periodRent = newRent;
              currentDate = new Date(periodEndDate);
              periodIndex++;

              if (periodIndex > 1000) break;
            }

            if (periods.length === 0) return null;

            return (
              <div className="mt-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-500">
                {/* Header */}
                <div className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5" />
                    <span className="font-semibold">Period-wise Rent Breakdown ({periods.length} periods)</span>
                  </div>
                  <div className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg font-semibold">{frequency}</div>
                </div>

                {/* Table */}
                <div className="max-h-[200px] overflow-y-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-teal-50 to-cyan-50 sticky top-0 z-10">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 border-b-2 border-teal-200">Period</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 border-b-2 border-teal-200">Start Date</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 border-b-2 border-teal-200">End Date</th>
                        <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 border-b-2 border-teal-200">Base Rent</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-700 border-b-2 border-teal-200">Increment</th>
                        <th className="px-4 py-3 text-right text-xs font-bold text-gray-700 border-b-2 border-teal-200">New Rent</th>
                      </tr>
                    </thead>
                    <tbody>
                      {periods.map((period, idx) => (
                        <tr
                          key={idx}
                          className="hover:bg-gradient-to-r hover:from-teal-50/50 hover:to-cyan-50/50 transition-all border-b border-gray-100 last:border-b-0"
                          style={{ animation: `fadeInUp 0.3s ease-out ${idx * 0.03}s both` }}
                        >
                          <td className="px-4 py-3 text-xs font-semibold text-gray-800">{period.name}</td>
                          <td className="px-4 py-3 text-xs text-gray-600">
                            {period.startDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                          </td>
                          <td className="px-4 py-3 text-xs text-gray-600">
                            {period.endDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                          </td>
                          <td className="px-4 py-3 text-xs text-right text-gray-700">
                            ₹{period.rent.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                          <td className="px-4 py-3 text-xs text-center">
                            {period.incrementPercent > 0 ? (
                              <span className="inline-block bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 px-2 py-1 rounded-lg font-semibold border border-emerald-200">
                                +{period.incrementPercent}%
                              </span>
                            ) : (
                              <span className="text-gray-400">—</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-xs text-right">
                            <span className={`font-bold ${period.newRent > period.rent ? "bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent" : "text-gray-800"}`}>
                              ₹{period.newRent.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Footer */}
                <div className="bg-gradient-to-r from-teal-50 via-cyan-50 to-blue-50 px-5 py-3 border-t-2 border-teal-100">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-5">
                      <div>
                        <span className="text-gray-600 font-semibold">Total Periods:</span>
                        <span className="ml-2 font-bold text-gray-900">{periods.length}</span>
                      </div>
                      <div className="h-4 w-px bg-teal-300" />
                      <div>
                        <span className="text-gray-600 font-semibold">Starting Rent:</span>
                        <span className="ml-2 font-bold text-gray-900">₹{rentAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
                      </div>
                      {incrementPercent > 0 && (
                        <>
                          <div className="h-4 w-px bg-cyan-300" />
                          <div>
                            <span className="text-gray-600 font-semibold">Final Rent:</span>
                            <span className="ml-2 font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                              ₹{periods[periods.length - 1].newRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <style dangerouslySetInnerHTML={{
                  __html: `
                    @keyframes fadeInUp {
                      from {
                        opacity: 0;
                        transform: translateY(4px);
                      }
                      to {
                        opacity: 1;
                        transform: translateY(0);
                      }
                    }
                  `
                }} />
              </div>
            );
          })()}
        </div>
