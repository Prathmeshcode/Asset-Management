        <div className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 px-6 py-5 sticky top-0 z-10">
          {/* Compact Card Container with Advanced Animated Border */}
          <div className="relative group">
            {/* Container */}
            <div className="relative bg-white rounded-[14px] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
              {/* Border Animation Layers */}
              <div className="absolute inset-0 rounded-[14px] border border-[#D9D9D9] pointer-events-none transition-opacity duration-300 group-hover:opacity-0"></div>
              <div className="absolute inset-0 rounded-[14px] border-2 border-blue-400 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 rounded-[14px] opacity-0 group-[.selected]:opacity-100 pointer-events-none transition-opacity duration-500">
                <div 
                  className="absolute inset-0 rounded-[14px] p-[2px] bg-gradient-to-r from-blue-500 via-purple-500 via-pink-500 to-blue-500"
                  style={{
                    backgroundSize: '300% 100%',
                    animation: 'borderFlow 1.4s linear infinite'
                  }}
                >
                  <div className="w-full h-full bg-white rounded-[13px]"></div>
                </div>
                <div className="absolute inset-0 rounded-[14px] bg-gradient-to-r from-blue-400/30 via-purple-400/30 to-pink-400/30 blur-lg animate-[pulse_2s_ease-in-out_infinite]"></div>
                <div 
                  className="absolute inset-0 rounded-[14px]"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.4) 50%, transparent 100%)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 1.4s linear infinite',
                    mixBlendMode: 'overlay'
                  }}
                ></div>
              </div>

              {/* Main Content Frame - vertical auto-layout, padding 24px, gap 24px */}
              <div className="relative z-10 flex flex-col gap-6 p-6">
                {/* Header: Property Info, Floor Info, Zone Info */}
                <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-b border-gray-200 -mx-6 -mt-6 px-5 py-3.5">
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-sm">
                        <Building2 className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Property</div>
                        <div className="text-sm font-semibold text-gray-800">{propertyInfo.propertyName}</div>
                      </div>
                    </div>
                    <div className="h-8 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center shadow-sm">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Floor</div>
                        <div className="text-sm font-semibold text-gray-800">{propertyInfo.floorNumber}</div>
                      </div>
                    </div>
                    <div className="h-8 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-sm">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Zone</div>
                        <div className="text-sm font-semibold text-gray-800">{propertyInfo.zone}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Section: Agreement ID, Renter Name, Duration, Rent Amount, Upload Document */}
                <div className="flex flex-col gap-4">
                  {/* Form Row - horizontal layout, gap 16px */}
                  <div className="flex items-end gap-4">
                    {/* Agreement ID */}
                    <div className="flex-[0.6]">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">Agreement ID</Label>
                      <div className="relative group/input">
                        <Input
                          value={formData.renterDetails?.agreementId || ""}
                          onChange={(e) =>
                            setFormData((prev: any) => ({
                              ...prev,
                              renterDetails: { ...prev.renterDetails, agreementId: e.target.value },
                            }))
                          }
                          className="h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all duration-200"
                          placeholder="AGR-2025"
                        />
                        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                      </div>
                    </div>

                    {/* Renter Name */}
                    <div className="flex-1">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Renter Name <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative group/input">
                        <Input
                          value={formData.renterDetails?.renterName || ""}
                          onChange={(e) =>
                            setFormData((prev: any) => ({
                              ...prev,
                              renterDetails: { ...prev.renterDetails, renterName: e.target.value },
                            }))
                          }
                          className="h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all"
                          placeholder="Enter renter name"
                        />
                        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                      </div>
                    </div>

                    {/* Duration From-To */}
                    <div className="flex-[1.2]">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Duration (From – To) <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex items-center gap-2">
                        <div className="relative flex-1 group/input">
                          <Input
                            type="date"
                            value={formData.renterDetails?.agreementDateFrom || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: { ...prev.renterDetails, agreementDateFrom: e.target.value },
                              }))
                            }
                            className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pr-9"
                            style={{ colorScheme: "light" }}
                          />
                          <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                        </div>
                        <span className="text-xs text-gray-400 font-medium">to</span>
                        <div className="relative flex-1 group/input">
                          <Input
                            type="date"
                            value={formData.renterDetails?.agreementDateTo || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: { ...prev.renterDetails, agreementDateTo: e.target.value },
                              }))
                            }
                            className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pr-9"
                            style={{ colorScheme: "light" }}
                          />
                          <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                        </div>
                      </div>
                    </div>

                    {/* Rent Amount */}
                    <div className="flex-[0.9]">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                        Rent Amount <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex items-center gap-2">
                        <div className="flex flex-col items-center gap-1 h-9 bg-gradient-to-r from-gray-100 to-gray-50 rounded-lg p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: { ...prev.renterDetails, rentSource: "agreement" },
                              }))
                            }
                            className={`flex-1 px-2 py-1 rounded-md text-[9px] font-bold transition-all duration-200 whitespace-nowrap ${
                              (formData.renterDetails?.rentSource || "agreement") === "agreement"
                                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                                : "text-gray-600 hover:text-gray-800 hover:bg-white/50"
                            }`}
                          >
                            AGR
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: { ...prev.renterDetails, rentSource: "survey" },
                              }))
                            }
                            className={`flex-1 px-2 py-1 rounded-md text-[9px] font-bold transition-all duration-200 whitespace-nowrap ${
                              formData.renterDetails?.rentSource === "survey"
                                ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-md"
                                : "text-gray-600 hover:text-gray-800 hover:bg-white/50"
                            }`}
                          >
                            SUR
                          </button>
                        </div>
                        <div className="relative flex-1 group/input">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">₹</span>
                          <Input
                            type="number"
                            min="1"
                            value={formData.renterDetails?.rentAmount || ""}
                            onChange={(e) => {
                              const value = parseFloat(e.target.value);
                              if (e.target.value === "" || value > 0) {
                                setFormData((prev: any) => ({
                                  ...prev,
                                  renterDetails: { ...prev.renterDetails, rentAmount: e.target.value },
                                }));
                              }
                            }}
                            className="h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pl-8"
                            placeholder="Monthly rent"
                          />
                          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Upload Document Section */}
                  <div>
                    <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">Agreement Document</Label>
                    <div className="flex items-center gap-3">
                      <div className="relative flex-1">
                        <Input
                          type="file"
                          id="document-upload"
                          className="hidden"
                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setUploadedDocument(file);
                              Swal.fire({
                                icon: "success",
                                title: "Document Uploaded",
                                text: `${file.name} has been uploaded successfully!`,
                                timer: 2000,
                                showConfirmButton: false,
                              });
                            }
                          }}
                        />
                        <label htmlFor="document-upload">
                          <Button
                            type="button"
                            variant="outline"
                            className="w-full h-9 text-xs bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 bg-[length:200%_100%] text-white border-none hover:bg-[position:100%_0] transition-all duration-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:scale-[1.03] active:scale-[0.97] relative overflow-hidden group"
                            asChild
                          >
                            <span className="flex items-center justify-center gap-2 cursor-pointer relative z-10">
                              <Upload className="w-4 h-4 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300" />
                              {uploadedDocument ? "Change Document" : "Upload Document"}
                              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
                            </span>
                          </Button>
                        </label>
                      </div>
                      {uploadedDocument && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setShowDocumentPreview(true)}
                          className="h-9 w-9 p-0 border-2 border-blue-400 bg-white hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50 transition-all duration-500 hover:border-cyan-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] group relative overflow-hidden"
                        >
                          <Eye className="w-4 h-4 text-blue-600 group-hover:text-cyan-600 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                        </Button>
                      )}
                    </div>
                    {uploadedDocument && (
                      <p className="text-[10px] text-green-600 mt-1.5 flex items-center gap-1">
                        <span className="inline-block w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        {uploadedDocument.name}
                      </p>
                    )}
                  </div>
                </div>

                {/* Document Preview Dialog */}
                {showDocumentPreview && uploadedDocument && (
                  <Dialog open={showDocumentPreview} onOpenChange={setShowDocumentPreview}>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
                      <DialogTitle>Document Preview</DialogTitle>
                      <DialogDescription>Preview of {uploadedDocument.name}</DialogDescription>
                      <div className="mt-4 border rounded-lg p-4 bg-gray-50">
                        {uploadedDocument.type.startsWith("image/") ? (
                          <img src={URL.createObjectURL(uploadedDocument)} alt="Document preview" className="w-full h-auto rounded-lg shadow-md" />
                        ) : (
                          <div className="text-center py-12">
                            <div className="text-6xl mb-4">📄</div>
                            <p className="text-gray-600 mb-2">{uploadedDocument.name}</p>
                            <p className="text-sm text-gray-500">File type: {uploadedDocument.type || "Unknown"}</p>
                            <p className="text-sm text-gray-500">Size: {(uploadedDocument.size / 1024).toFixed(2)} KB</p>
                            <Button
                              onClick={() => {
                                const url = URL.createObjectURL(uploadedDocument);
                                const a = document.createElement("a");
                                a.href = url;
                                a.download = uploadedDocument.name;
                                a.click();
                              }}
                              className="mt-4"
                            >
                              Download Document
                            </Button>
                          </div>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                )}

                {/* Rent Increment Card - vertical layout, padding 24px, gap 20px */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6 flex flex-col gap-5">
                  {/* Title Row */}
                  <h3 className="text-xs font-bold text-gray-700 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    Rent Increment Card
                  </h3>

                  {/* Increment Settings Row - horizontal layout, gap 16px, responsive widths */}
                  <div className="flex items-end gap-4">
                    {/* Increment Frequency */}
                    <div className="flex-1">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">Increment Frequency</Label>
                      <Select
                        value={formData.renterDetails?.incrementFrequency || "Yearly"}
                        onValueChange={(value) =>
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: { ...prev.renterDetails, incrementFrequency: value },
                          }))
                        }
                      >
                        <SelectTrigger className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 hover:border-blue-300 transition-all">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="No Increment">No Increment</SelectItem>
                          <SelectItem value="Monthly">Monthly</SelectItem>
                          <SelectItem value="Yearly">Yearly</SelectItem>
                          <SelectItem value="Quarterly">Quarterly</SelectItem>
                          <SelectItem value="Custom Date">Custom Date</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Custom Date (conditional) */}
                    {formData.renterDetails?.incrementFrequency === "Custom Date" && (
                      <div className="flex-1 animate-[slideIn_0.3s_ease-out]">
                        <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">Custom Date</Label>
                        <div className="relative group/input">
                          <Input
                            type="date"
                            value={formData.renterDetails?.customIncrementDate || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: { ...prev.renterDetails, customIncrementDate: e.target.value },
                              }))
                            }
                            className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all pr-9"
                            style={{ colorScheme: "light" }}
                          />
                          <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                        </div>
                      </div>
                    )}

                    {/* Increment Type */}
                    <div className="flex-1">
                      <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">Increment Type</Label>
                      <Select
                        value={formData.renterDetails?.incrementType || "Percentage"}
                        onValueChange={(value) =>
                          setFormData((prev: any) => ({
                            ...prev,
                            renterDetails: { ...prev.renterDetails, incrementType: value, incrementValue: "" },
                          }))
                        }
                      >
                        <SelectTrigger className="h-9 text-xs bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 hover:border-blue-300 transition-all">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Percentage">Percentage</SelectItem>
                          <SelectItem value="Fixed Amount">Fixed Amount</SelectItem>
                          <SelectItem value="No Increment">No Increment</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Increment Value (conditional - only for Percentage or Fixed Amount) */}
                    {(formData.renterDetails?.incrementType === "Percentage" || formData.renterDetails?.incrementType === "Fixed Amount") && (
                      <div className="flex-1 animate-[slideIn_0.3s_ease-out]">
                        <Label className="text-[11px] font-semibold text-gray-700 mb-1.5 block">
                          {formData.renterDetails?.incrementType === "Percentage" ? "Increment %" : "Increment Amount"}
                        </Label>
                        <div className="relative group/input">
                          {formData.renterDetails?.incrementType === "Fixed Amount" && (
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">₹</span>
                          )}
                          <Input
                            type="number"
                            min="0"
                            step={formData.renterDetails?.incrementType === "Percentage" ? "0.1" : "1"}
                            value={formData.renterDetails?.incrementValue || ""}
                            onChange={(e) =>
                              setFormData((prev: any) => ({
                                ...prev,
                                renterDetails: { ...prev.renterDetails, incrementValue: e.target.value },
                              }))
                            }
                            className={`h-9 text-sm bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-300 transition-all ${
                              formData.renterDetails?.incrementType === "Fixed Amount" ? "pl-8" : ""
                            }`}
                            placeholder="0"
                          />
                          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-focus-within/input:w-full transition-all duration-300"></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Preview Section - horizontal, evenly spaced */}
                  {formData.renterDetails?.incrementFrequency !== "No Increment" &&
                    formData.renterDetails?.incrementType !== "No Increment" &&
                    (() => {
                      const rentAmount = parseFloat(formData.renterDetails?.rentAmount || "0");
                      const incrementValue = parseFloat(formData.renterDetails?.incrementValue || "0");
                      const incrementType = formData.renterDetails?.incrementType || "Percentage";

                      let nextYearMonthlyRent = rentAmount;
                      if (incrementType === "Percentage" && incrementValue > 0) {
                        nextYearMonthlyRent = rentAmount + (rentAmount * incrementValue) / 100;
                      } else if (incrementType === "Fixed Amount" && incrementValue > 0) {
                        nextYearMonthlyRent = rentAmount + incrementValue;
                      }

                      const nextYearAnnualRent = nextYearMonthlyRent * 12;

                      return (
                        <div className="bg-white border border-blue-200 rounded-lg px-4 py-3 flex items-center justify-between animate-[fadeIn_0.3s_ease-out]">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-600 font-medium">Next Year Monthly Rent:</span>
                            <span className="font-bold text-blue-600">
                              ₹{nextYearMonthlyRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                          <div className="h-4 w-px bg-gray-300"></div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-600 font-medium">Next Year Annual Rent:</span>
                            <span className="font-bold text-purple-600">
                              ₹{nextYearAnnualRent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                        </div>
                      );
                    })()}
                </div>

                {/* Summary Bar - horizontal layout, padding 16px, evenly distributed */}
                <div className="bg-gradient-to-r from-slate-50 via-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg px-4 py-3 shadow-sm">
                  <div className="flex items-center justify-between flex-wrap gap-x-5 gap-y-2 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Current Rent:</span>
                      <span className="font-bold text-gray-800">
                        ₹{parseFloat(formData.renterDetails?.rentAmount || "0").toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Increment Value:</span>
                      <span className={`font-bold ${parseFloat(formData.renterDetails?.incrementValue || "0") > 0 ? "text-green-600" : "text-gray-500"}`}>
                        {formData.renterDetails?.incrementType === "Fixed Amount"
                          ? `₹${parseFloat(formData.renterDetails?.incrementValue || "0").toLocaleString("en-IN")}`
                          : `${formData.renterDetails?.incrementValue || "0"}%`}
                      </span>
                    </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Type:</span>
                      <span className="font-bold text-gray-800">{formData.renterDetails?.incrementType || "Percentage"}</span>
                    </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Duration:</span>
                      <span className="font-bold text-gray-800">
                        {formData.renterDetails?.agreementDateFrom && formData.renterDetails?.agreementDateTo
                          ? (() => {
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
                                return `${years}Y ${months}M ${days}D`;
                              }
                              return "Invalid";
                            })()
                          : "Not Set"}
                      </span>
                    </div>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600 font-medium">Annual Rent Total:</span>
                      <span className="font-bold text-blue-600">
                        ₹{(parseFloat(formData.renterDetails?.rentAmount || "0") * 12).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-end gap-3 pt-2">
                  <Button
                    onClick={onClose}
                    variant="outline"
                    className="border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 px-8 h-10 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-md"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      const errors = [];
                      if (!formData.renterDetails?.renterName?.trim()) errors.push("Renter Name is required");
                      if (!formData.renterDetails?.rentAmount || parseFloat(formData.renterDetails.rentAmount) <= 0) errors.push("Rent Amount must be greater than 0");
                      if (!formData.renterDetails?.agreementDateFrom) errors.push("Agreement Start Date is required");
                      if (!formData.renterDetails?.agreementDateTo) errors.push("Agreement End Date is required");
                      if (formData.renterDetails?.agreementDateFrom && formData.renterDetails?.agreementDateTo) {
                        const fromDate = new Date(formData.renterDetails.agreementDateFrom);
                        const toDate = new Date(formData.renterDetails.agreementDateTo);
                        if (toDate <= fromDate) errors.push("End date must be after start date");
                      }

                      if (errors.length > 0) {
                        Swal.fire({
                          title: "Validation Error",
                          html: "<ul style='text-align: left; padding-left: 20px;'>" + errors.map((err) => `<li>${err}</li>`).join("") + "</ul>",
                          icon: "error",
                          confirmButtonText: "OK",
                          confirmButtonColor: "#EF4444",
                        });
                        return;
                      }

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

                      const rentAmount = parseFloat(formData.renterDetails.rentAmount);
                      const annualRent = rentAmount * 12;

                      const renterData = {
                        agreementId: formData.renterDetails.agreementId || `AGR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 99999) + 1).padStart(5, "0")}`,
                        renterName: formData.renterDetails.renterName,
                        agreementDateFrom: formData.renterDetails.agreementDateFrom,
                        agreementDateTo: formData.renterDetails.agreementDateTo,
                        duration: `${years}Y ${months}M ${days}D`,
                        rentSource: formData.renterDetails.rentSource || "agreement",
                        rentAmount: rentAmount,
                        annualRentTotal: annualRent,
                        incrementFrequency: formData.renterDetails.incrementFrequency || "Yearly",
                        incrementType: formData.renterDetails.incrementType || "Percentage",
                        incrementValue: formData.renterDetails.incrementValue || "0",
                        addedAt: new Date().toISOString(),
                      };

                      console.log("✅ Renter Agreement Added:", renterData);

                      Swal.fire({
                        html: '<div style="text-align: center; padding: 20px;">🎉 Renter details added successfully!</div>',
                        background: "#D1FAE5",
                        showConfirmButton: false,
                        timer: 2000,
                        timerProgressBar: true,
                        position: "center",
                        toast: false,
                        backdrop: true,
                        customClass: {
                          popup: "rounded-xl shadow-2xl",
                          htmlContainer: "text-green-800 font-semibold text-lg",
                        },
                      });

                      setFormData((prev: any) => ({
                        ...prev,
                        renterDetails: {
                          agreementId: "",
                          renterName: "",
                          agreementDateFrom: "",
                          agreementDateTo: "",
                          rentSource: "agreement",
                          rentAmount: "",
                          incrementFrequency: "Yearly",
                          incrementType: "Percentage",
                          incrementValue: "",
                        },
                      }));

                      onClose();
                      if (onRenterAdd) onRenterAdd(renterData.renterName, annualRent);
                    }}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 h-10 rounded-lg shadow-md font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animation Styles */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            
            @keyframes slideIn {
              from { 
                opacity: 0;
                transform: translateX(-10px);
              }
              to { 
                opacity: 1;
                transform: translateX(0);
              }
            }
            
            @keyframes borderFlow {
              0% { background-position: 0% 50%; }
              100% { background-position: 300% 50%; }
            }
            
            @keyframes shimmer {
              0% { background-position: -200% 50%; }
              100% { background-position: 200% 50%; }
            }
          `,
          }}
        />
