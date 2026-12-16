# Hybrid solar distiller

DHS-C stands for **Destilador Híbrido Solar Cool**. Grupo Homo Rodantes built it at the Instituto de Ingeniería Eléctrica, Facultad de Ingeniería, Universidad de la República, Uruguay, for TallerINE Energías Renovables 2026. The team was Sergio Ribero, Anthony Ferreira, Ignacio Ramos, Facundo Del Duca and Belén González.

A clear lid admits sunlight to a shallow black basin. The warm water evaporates. Two cooled slopes help water collect as droplets above a separate receiver. The engineering question is whether spending scarce battery energy on those slopes improves the volume collected per day.

The [3D explorer](#explorer) shows our **R2 design proposal** on the team's original physical base. The [build log](#workshop) shows what reached the bench. The team tested the pump, cooling cells and heaters. Weather and electrical faults prevented a complete solar distillation test. There is no validated 2026 yield, water quality result or autonomous runtime.

## Purpose and evidence

Water supply stress in Uruguay motivated a small, locally buildable demonstrator. The starting point was Ignacio Ramos's 2020 still with a black tray, a separate collection path and a fan-cooled heat sink. Its log describes about 300 mL collected from 1.5 L on day one and about 350 mL on day two. Those are historical observations on a different device. The 2026 team added thermoelectric cooling, feedwater heat recovery, two batteries and motor control.

The three energy paths have different jobs. Solar heat warms water directly across the whole basin. Photovoltaic panels supply a charger. The batteries handle brief loads much larger than instantaneous panel power. A warm basin can keep evaporating when the electronics stop, although the rate of passive collection needs measurement.

**Water quality remains unverified.** Evaporation leaves most dissolved salts behind, but splashing can transfer brine and volatile contaminants can pass into the condensate. Stagnant collection surfaces can also recontaminate it. Treat the output as experimental. See the [CDC water treatment guide](https://www.cdc.gov/drinking-water/about/about-home-water-treatment-systems.html).

### How to read the reconstruction

The Version 2.0 report, v12 meshes, photos and video take precedence over the early SOL-DEW design notes. The report itself mixes desired automatic operation with June's manual retrofit. Dated test records resolve that conflict. Hardware shown in photos is retained where it agrees with the final assembly. The PCB, insulation, drain and additional instrumentation are proposals. No circuitry or external pumps are driven by this viewer.

## Construction and fit

The base is a clear food-storage style tub. The team cut matte black 3 mm acrylic from 600 × 400 mm stock, abraded the bonding areas and fixed the partitions with hot silicone. Cold silicone and polymer sealant closed remaining leaks after water tests. The irregular beads, front screw terminals, red and black leads, yellow float wires, clear lid flange and 8 mm blue hose runs are visible in the model.

| Part | Source dimension | Representation in the viewer |
|---|---|---|
| Tub | Approx. 452.5 × 260 × 170 mm, nominal 20 L | Tapered shell. The molded rim and lid overhang the tub. |
| Solar basin | 320 × 290 × 60 mm in the text | 318 × 246 mm floor near 109 mm elevation. The reported 290 mm would exceed the outside width. |
| Hot well | 100 × 110 mm in the plan, 100 × 100 in the calculation | Approx. 106 × 92 mm between divider centerlines, under the square inlet |
| Prechamber | 100 × 90 mm | Rear pocket, narrowed to fit the tub |
| Receiver | 80 × 100 mm, about 1 L | Removable front insert, about 94 × 62 mm clear area by 150 mm deep, around 0.87 L before clearance |
| Condenser | Nominal 100 × 110 mm base in the report | Mesh throat about 100 mm square. Upper shell 171 × 114 × 171 mm and lower body 179.18 × 112.5 × 189.62 mm in X/Y/Z, including the spout. |

The short end contains three pockets. In the front view, the receiver sits behind the yellow wires, the heater well lies under the head and the prechamber sits at the back. This is the report's plan rotated to match the workshop photograph. All three extend below the basin. The two batteries, controller and pump occupy the dry space under the raised floor. The two external PV modules and supply bucket are off-model. The free blue hose is the intake.

The shape of the tub, water heights, pump envelope, fillet sizes, fittings and wire bends are inferred. The model uses a 99 mm seat height from the lower mesh origin so the raised collar nests inside the cap. The lid opening, mounting depth, catchment slope, terminal clearances and usable volume require measurements on the hardware. The exploded view moves assemblies apart for inspection. It does not simulate a disassembly sequence or flexible-hose strain.

The cap is derived from the repaired final upper STL and the lower body from the final pro_no_max mesh. Both share a 50 mm X/Z center and vertical Y. The cap is reduced from 296,998 to 18,000 triangles for the web. The base retains all 12,540 triangles. Coordinate quantization is 0.005 mm. Use the originals for dimensional work.

[Inspect the housing and lid](#explorer/body)

## Water path

[Follow the four stages in 3D](#explorer/water)

1. **Intake and prime.** The 12 V diaphragm pump draws from the external source. During the tests this was a bucket. Run the pump alone at first. The marked tee divides the intake into two branches feeding the hot-side copper blocks.
2. **Heat recovery.** A second tee collects the warmer outlets. Water entering the prechamber has picked up heat that would otherwise have been discarded. The flow also limits the Peltier hot-side temperature. Total flow cannot prove that both parallel branches are clear.
3. **Level and replenishment.** Contact electrodes detect prechamber fill. The opening near the top communicates with the heater well, which communicates with the solar basin above the deck. A high overflow releases surplus feed. A proposed low drain allows settled solids and concentrated brine to be purged.
4. **Evaporation.** Sunlight warms the black basin. Two submerged heaters assist in the narrower well. Water vapor from the shared headspace rises through the lid opening into the condenser. No pump drives vapor.
5. **Collection.** Drops on the cold slopes descend to the lower channel. The outlet and short drip tube lead to the removable front tank. Its lid-mounted float signals full. The top indicator shows that condition and the controller should stop production.

The report's early design mentions a check valve. The build description says it could not be obtained. The team connected the pockets directly. A hot-water trial did not show obvious reverse loss under that particular inflow. Hydrostatic head, flow resistance and the pump determine actual movement. A shared opening still permits mixing when the pump stops. Fresh cold feed can erase a heating pulse. A metered bypass to the source is a future comparison if the observed overflow wastes too much heat.

A useful balance over one cycle is **feed = product + overflow + purge + change in stored water + uncollected vapor and leaks**, using mass throughout. A closed salt balance should account for concentrated water left in the wells. A simple before-and-after change in basin height cannot establish product yield.

[Inspect the chambers](#explorer/chambers) · [Follow the cooling circuit](#explorer/cooling)

## Heat and evaporation

Molecules escape the surface below boiling. Warmer water has a higher saturation vapor pressure, so evaporation tends to increase with surface temperature, exposed area and renewal of moist air above the surface. A sealed, humid headspace without a condensing sink approaches equilibrium. Dissolved salt lowers water activity. A black floor absorbs short-wave radiation, conducts heat to the adjacent water and promotes convection as warmer, less dense water rises.

A first balance for the connected liquid is **m cₚ dT/dt = α τ G A + Pₕ + ṁᵢₙ cₚ (Tᵢₙ − T) − UAₗ (T − Tₐ) − ṁᵥ hfg**. Here α is absorber efficiency, τ is lid transmission, G is irradiance and A is exposed area. The loss term groups conduction, air convection and an approximate radiation loss. The last term is latent heat carried by vapor. Recovered heat appears in the inlet temperature and should be counted only once.

The model floor is about 0.078 m². At an illustrative 800 W/m² it intercepts around 63 W before optical losses, orientation and shade from the condenser. A shallow fill heats faster because it has lower thermal mass. It also leaves less margin above the heaters. The proposed 4 mm underside insulation limits one loss path into the dry bay. The air and plastic temperatures still need monitoring.

### Rechecking the report

The report uses 0.32 × 0.29 × 0.06 m for the solar space and 0.10 × 0.10 × 0.17 m for the hot well. These give 5.568 and 1.700 L, nominally 7.268 kg total. They are geometric estimates before freeboard, inserts or the width correction. With cₚ = 4,190 J/(kg·K) and 20 to 60 °C, **Q = mcₚΔT ≈ 1.218 MJ**. At 70 W this takes 4.83 hours. At the alternative 38 W quoted in the same report it takes 8.90 hours. Neither value includes sunlight or losses.

Heating to 60 °C accounts for sensible heat alone. Evaporating 1 kg requires roughly another [2.36 MJ](https://instrumentationandcontrol.net/steam-saturation-properties-table.php) at that temperature. Even 70 W fully converted to latent heat would evaporate only about 107 g per hour. A real receiver captures a fraction of that vapor. The report's 4.8 hours must not be used as a time to distill the entire charge.

Two equal resistors in series share the voltage. From a 12 V, 140 W rating, each would have R ≈ 1.03 Ω. The pair draws about 5.82 A at 12 V and dissipates about 69.8 W by I²R. The report also quotes 19 W per element. Measure resistance, loaded terminal voltage and branch current together to resolve that discrepancy. At night the team saw **15 to 18 °C over ten minutes**. Without a weighed fill and representative temperature measurements, this cannot establish heater efficiency.

[Inspect the solar basin](#explorer/basin)

## Condensation and cooling

The dew point is the temperature where the saturation pressure equals the local water-vapor partial pressure. A cold plate below this dew point can collect droplets. Merely being colder than the surrounding air is insufficient if that air is dry. The cold surface must also conduct away the latent heat released as the droplets grow.

The team iterated from a simple pyramid through split-shell gutter designs to the v12 head. Two PLA prints form the collector and the sloping cap. Polished aluminum panels, thermal compound and foil extend the cold area beyond the two TEC1-12706 openings. In the workshop, a 3D pen held the exterior blocks in place. The corners, ridge seams and paste layers matter because contact resistance adds to the temperature rise. Condensate follows gravity down the slopes into the channel around the raised vapor throat. Small openings provide drainage and pressure communication. The channel encourages escaping vapor to meet cooler liquid. Its effectiveness has not been quantified.

Each Peltier tile has many electrically series-connected semiconductor couples conducting heat in parallel between ceramic plates. Current transports heat across the junctions. Reversing it reverses the pumping direction. Joule heating and conduction back across the temperature gradient consume some of the benefit. A simple cold-face model is **Q̇c ≈ S I Tc − ½I²R − K(Th − Tc)**, with absolute cold temperature Tc, effective Seebeck coefficient S and thermal conductance K.

At steady state the copper blocks must reject **Q̇h = Q̇c + VI**. Water-side heat transfer is about **ṁ cₚ ΔT**. For example, 40 W at 0.5 L/min gives only about 1.15 °C of warming. This is an illustrative balance. The actual split and flow were not logged. The series electrical connection shares current between the tiles. Their voltage depends on temperature and thermoelectric back EMF, so the report's 25 W resistive approximation is a budgeting assumption.

The bench observation of 0 °C at a cold face says little about sustained cooling under a vapor load. Measure both hot faces and actual flow before permitting power. A pump command alone cannot detect a blockage. Keep the head vented and cool the blocks briefly after switch-off. See [Ferrotec’s thermoelectric reference](https://thermal.ferrotec.com/technology/thermoelectric-reference-guide/thermalref01/).

[Open the condenser](#explorer/condenser)

## Solar power and storage

Light creates electron–hole pairs in a semiconductor. The junction field separates them. A first photovoltaic model puts a light-generated current in parallel with a diode and a leakage resistance, plus series resistance in the output path. Higher irradiance mainly raises available current. Hotter cells generally lose voltage. The I–V curve runs from short-circuit current at zero voltage to open-circuit voltage at zero current. Power is zero at either end. The P–V maximum sits near the knee where **I + V dI/dV = 0**.

The early packet lists one 10 W panel, Voc 21.6 V, Isc 0.61 A, Vmp 18 V and Imp 0.55 A. Activity 3's resistive sweep identifies roughly 18 V and 520 mA near peak, or 9.36 W. The associated 32 Ω setting would imply 16.64 V at that current. Treat the rounded observations as approximate. The team tested tilt, orientation, shading and cloud effects. North-facing exposure was favorable in Montevideo. The final parts list names two panels. Their combined field output and wiring were not established. Even a hypothetical 20 W pair cannot sustain the estimated active cycle continuously.

### Charging and regulation

The lab charger used a blocking diode, LM317, feedback resistors, a Zener and BC547B transistor. Reverse blocking limits battery discharge into the panel. Once the threshold network conducts it changes the regulator feedback to curtail charge. Activity 5 reports an observed threshold around 14.12 V. The associated LTspice file models the battery with a voltage source and series resistance. It cannot establish long-term charging behavior.

A separate **logic regulator** failed during integration. For the [LM317](https://www.ti.com/product/LM317), ignoring adjust current, 5 V from a 1.25 V reference and R1 = 220 Ω requires R2 ≈ 660 Ω. The report prints 792 Ω, which would give about 5.75 V in that ideal model. This discrepancy does not prove the cause of the failure. A linear device dropping 12 V to 5 V dissipates 3.5 W at just 0.5 A. A buck converter chops the input and uses an inductor, switching path, capacitor and feedback to deliver the lower voltage with much less dissipation. The June retrofit used a 5 A DC–DC module. Regulating logic power and charging a lead-acid battery require different control functions.

### Why use two batteries?

During discharge, the negative lead electrode forms lead sulfate and releases electrons. At the positive lead-dioxide electrode, reduction consumes electrons and acid, forming lead sulfate and water. The combined reaction is **Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O**. Charging reverses it. Acid concentration, temperature, internal resistance, load sag, aging and prior charge all affect terminal voltage. A reading immediately after charging can overstate useful capacity.

Each nominal 12 V, 7 Ah battery stores about 84 Wh at its rating conditions. One feeds the process while the other can receive solar charge. The manual selector swapped the roles at the deadline. R2 proposes an automatic unloaded transfer. Two batteries lengthen operation but do not correct a daily energy deficit. Replacing 58.8 Wh from one ideal 10 W panel requires at least 5.88 equivalent full-sun hours, longer with losses and taper. High discharge rates reduce accessible capacity. Ventilation, terminal protection and the actual battery manufacturer's charge limits take precedence over an illustrative state-of-charge model. See the [Yuasa NP7-12 example](https://www.yuasa.com/uk/yuasadatasheet/index/download/?sku=NP7-12).

[Inspect the battery bay](#explorer/power)

## Duty cycle and test data

The report assumes 5.82 A for both heaters in series, 2.08 A for both Peltier cells in series and 0.70 A for the pump. At 12 V all three branches together would be about 103 W. In the example cycle, heating and cooling alternate. The calculation below changes the timing on **one battery**. It excludes charging and assumes constant branch currents. Use the auxiliary current field to explore controller and relay overhead.

<!-- calculator -->

The three-minute heat segment consumes 0.291 Ah. Five minutes of pump and cooling consume 0.232 Ah. The total is 0.523 Ah per cycle, giving 9.38 cycles or about 75 minutes on a nominal 4.9 Ah allowance. The whiteboard and report round to 0.30 + 0.20 = 0.50 Ah, giving 78.4 minutes. A later sentence says 1.18 minutes, inconsistent with the preceding units. These are estimates. They omit priming, cooldown, voltage dependence and rate derating.

| Observation | Interpretation |
|---|---|
| 12.94 V and 1.607 A in the final report | If simultaneous, the input is 20.79 W. The report and slide 17 quote 19.3 W, which corresponds to 12.00 V × 1.607 A. Keep the raw readings and repeat with synchronized meters. |
| 0 °C minimum cold face | A point measurement. No heat-lift curve or loaded collection rate follows from it. |
| 3 °C rise in ten minutes at night | Heater-only test with no sunlight. Starting fill mass and mixing must accompany any repeat. |
| Flow and hot-water retention | Supports operation of the pump and partitions under the trial conditions. The night trial produced no verified distillation result. |

## Controller and PCB

The proposed **DHS-C R2** is a 200 × 140 × 1.6 mm four-layer carrier. It combines a socketed Nano, a driver, pluggable power converters, a changeover cartridge, five normally open relay cartridges and field connectors. The proposal replaces the hand-wired micarta board. The carrier traces, holes, component positions and pin schedule come from the same design data as the 3D model.

<!-- pcb -->

[Open the functional power diagram](power-path.svg)

### Power-path specification

| Interface | Electrical function |
|---|---|
| J1 → M1 → K2 | PV positive and common return into a solar charging module. Its regulated output reaches the transfer contact only when K2 closes. |
| J2, J3 → K1 | Each separately protected battery positive reaches both throws of opposite poles. K1 released assigns A to charge and B to load. Energizing it reverses those roles. |
| D1, D2 → F4 → M2 | Diode OR keeps the controller alive through transfer without directly paralleling the positives. M2 supplies regulated 5 V to the Nano and sensors. The OR path can draw from either bank. |
| K3 → F1–F3 → K4–K6 | The load master feeds three independently fused branches. K4 serves J4 pump, K5 serves J5 series heaters, K6 serves J6 series TECs. D3 clamps the pump branch. |
| J7 and J8 | External normally open proof loops interrupt coil supply. J7 requires immersed heaters and thermal permission. J8 requires flow through both blocks and acceptable hot-face temperatures. An open wire removes permission. |
| U2 and RN1 | Six active-high Nano signals drive ULN2803A low-side channels with 47 kΩ input pull-downs. The common clamp connects to AUX. Check coil pickup at minimum voltage after diode and driver drops, and release time with the clamp. |

K1 is specified as a linked break-before-make DPDT device. Command all processes off, isolate charger and bus, verify release, change K1, wait for contact settlement and only then reconnect a valid bank. The proposed contact logic reduces independent switching combinations. It cannot detect a welded contact on its own. Add auxiliary contact feedback and charger inhibit before automated field use. Verify the selected charger permits an open battery output with PV present. Otherwise disconnect PV first with an independent rated device.

The two converter footprints are **module interface contracts**. M1 targets an input-regulating solar charger with lead-acid charge control, reverse protection, battery temperature sensing and current limiting. The [TI BQ24650](https://www.ti.com/product/BQ24650) is a candidate controller. Its 28 V operating ceiling rules out assuming two 21.6 V open-circuit panels in series. Confirm actual cold Voc, polarity, parallel protection and charger settings. M2 targets a 5 V step-down supply with a verified thermal budget, such as a qualified [LM2596-based module](https://www.ti.com/product/LM2596). The chips themselves do not fit the defined module connectors. The relay interfaces likewise require matched cartridges or revised footprints.

### Sensors and control

| Nano pins | R2 assignment |
|---|---|
| A0, A1 | A and B through 12 kΩ / 4.7 kΩ dividers with 100 nF filters. Ratio 3.553. A 14.4 V bank gives about 4.05 V. Calibrate the reference and check transient clamping. |
| A2, A3 | Light and water temperature on J10. Verify actual LDR polarity and thermal calibration. |
| A4, A5 | J11 expansion for I²C display or telemetry. |
| A6, A7 | Analog flow and hot-side feedback on J14, mirrored on J11. One signal source per net. Independent trips use J8. |
| D2, D3 | Conditioned prechamber level and receiver float on J9. Qualify electrolyte conductivity and contact bounce. |
| D4, D8, D12 | Service reset request and reserved feedback on J12. SW1 drives hardware reset. |
| D5, D6, D7 | Select, charge enable and load enable. All active high at U2. |
| D9, D10, D11 | Pump, heater and cooler requests. |
| D13, TX, RX | External indicator through R5 and serial service on J13. LD1 shows the 5 V rail. |

**The archived sketches are incompatible with R2 as written.** Their D5–D8 interface assumes four active-low battery relays. Loading one unchanged could energize unintended paths. Use the [Nano pin map](https://docs.arduino.cc/hardware/nano/) and [ST driver data](https://www.st.com/content/st_com/en/products/interfaces-and-transceivers/darlington-arrays/uln2803a.html) when developing the replacement.

### Board review status

Front and back layers carry branch power and signals, In1 is the common return plane and In2 carries additional signals. The broad outer paths are nominally 2.5 mm. The narrow tracks are for sensing or control. Ground must be repoured in KiCad. Four 3.4 mm holes use standoffs on 190 × 130 mm centers. Locate battery protection at the battery ends as well as the branch fuses. Mechanical service space, splash barriers and a vented battery area must be verified.

The exported layout is a routed design study. Release requires verified footprints, a selected parts list with actual DC interruption ratings, fuse and wire coordination, thermal and inrush analysis, fault and transient protection, return-path review, independent heater cutoffs, creepage and corrosion review, manufacturer DRC, bench validation and revised firmware. The dry-bay placement is particularly sensitive to water ingress and battery venting. Do not fabricate or energize from this revision.

[Inspect the R2 board](#explorer/board)

## Firmware and sequencing

The original concept used battery relays, a light sensor, a temperature input, prechamber electrodes and a clean-tank float. An early flip-flop scheme was dropped because selection alone could not decide when each battery was ready. The June fallback kept relays but used manual load switches, a two-position bank selector and a local thermostat. This thermostat only cycled heat between its configured thresholds.

The repository contains distinct programs. The Drive sketch treats an ADC reading below 900 as daylight. The v3 sketch uses above 200. Their temperature and light mappings cannot be selected without checking the actual divider. The v3 code uses a divider factor of 3.5, five-minute bank checks and 11.8 / 12.8 V thresholds. It maps stronger light to 10 → 3 minutes of heat and 5 → 15 minutes of cooling with a raw thermal threshold of 600. It can request TEC and pump in the same transition. The pump diagnostic forces D9 high, holds heat and cooling off and reports analog samples. It is a bench probe.

### Proposed control sequence

Adopt the richer SOL-DEW controller's state structure, with an R2-specific output layer and additional physical checks. The following times and thresholds are inherited development settings. They require calibration for the actual hardware.

1. **Boot and wait.** Start with all requests low, check latched faults and validate the ADC supply. The SOL-DEW sketch filters samples every 500 ms, uses 25% sun with a six-point hysteresis band and confirms light for 90 s or darkness for 45 s.
2. **Choose a bank.** The example uses 12.50 V sustained for 10 s to enter service. At 11.80 V for 10 s stop and transfer if possible. At 10.80 V for 1.5 s request emergency shutdown. Keep charge control separate from those load thresholds. Include independent undervoltage protection even for the always-on auxiliary supply.
3. **Fill.** Run the pump without heat or TEC. Confirm water in the prechamber and local immersion in the hot well. Stop on a five-minute fill timeout. A full receiver or invalid sensors inhibit production.
4. **Heat.** Use a 1–10 minute light-dependent ceiling and the example 65 °C target, subject to material qualification. A failed temperature probe, lost immersion or high-limit trip removes heat immediately. Verify the sensor type before converting ADC counts to degrees.
5. **Prime and cool.** Establish circulation for at least 12 s and require flow proof before requesting TEC. Run for a light-dependent 2–7 minutes while continuously checking both paths. Remove TEC first. Allow 60 s of residual cooling where water and electrical conditions permit.
6. **Reassess.** Refill or repeat. A full receiver blocks further production and lights the beacon. A dangerous fault latches and requires diagnosis before reset. Repeated cycling under a tripped interlock can hide a hardware fault.

The three-plus-five minute calculation is a separate budgeting example. Different timing policies change average current substantially. The physical build did not complete an autonomous cycle with these settings.

## Validation plan

Start with the wet compartment isolated from the electronics. Weigh the working fill, map the overflow level, test the partitions and drip outlet with a visible tracer, and check that the receiver stays uncontaminated during tilt and pump stops. Measure both branch flows before fitting active cooling. Record block inlet and outlet temperatures, hot-face temperature, liner temperature and ambient humidity. Verify that loss of either branch removes TEC permission.

A qualified electrical reviewer should verify the selected modules, protections and enclosure before powering hardware. Test controller logic with simulated levels, stuck contacts, low battery, dark transitions, missing sensors and a full tank. Validate rail startup, relay dead time and shutdown behavior using current-limited test equipment and dummy loads. Verify protection independently of software. Check temperature rise at the power paths and connectors.

Compare matched daylight runs with passive solar heat, pump only, active cooling and finally heater assist. Hold initial water mass and salinity constant. Record irradiance, shade, weather, energy at the battery and panel terminals, product mass and feed mass throughout. Report mL per hour, Wh per liter, fraction recovered and conductivity reduction with uncertainty. Repeat on multiple days. Conductivity alone cannot establish potability.

A purge, added insulation and instrumentation are represented in R2. Better high-temperature polymers, flotation, remote telemetry, battery chemistry changes and a different cooling technology remain separate experiments. Battery chemistry changes require a matching charger and protection architecture. Keep the prototype atmospheric. A sealed or floating version would need a separate pressure, buoyancy, stability and electrical safety review.

## Source register

This guide uses the following repository paths relative to the checkout. The browser bundle includes selected reduced photos and the two web meshes. The source archive remains separate.

| Evidence | What it establishes |
|---|---|
| 03_DEFINITIVE_REPORTS_AND_DOCS · Proyecto_Final_DHS-C_v2.0_DEFINITIVE.md and original Word report | Lines 549–705 list hardware and geometry. 720–944 detail water, wiring and assembly. 950–1178 supply theory. 1179–1368 record observations, failures and proposed upgrades. |
| 03 · extracted_report_figures/v2_definitive | Images 16 and 33 show the partition plan. 17, 35 and 36 show head geometry. 19, 26, 27 and 38 document measurements and hardware. 28 is the discarded flip-flop. |
| 03 · PechaKucha_Slides_Narrative_and_Metrics.md | Presentation narrative and slides 16–19 on automation, power, failures and future work |
| 02_3D_CAD_AND_MESHES | Repaired upper v2 and pro_no_max_v50000 lower STLs, v12 views and section. Earlier v3 and v7/v8 designs establish development history. |
| 07_REFERENCE_PHOTOS | IMG_3591/3592/3633 for chamber geometry, 3674–3701 for liner and tubing, 3740/3747/3748 for tests, 3771/3773 and final workbench views for controls |
| 08_VIDEOS | 01 around 23–45 s for the lid and hose routing. 02 around 5–33 s for heaters and joints. 03 and 04 around 2–12 s show overlapping battery, relay and head views. 05 around 3–12 s shows water return and tubing. |
| 05_ELECTRONICS_AND_FIRMWARE | System diagram, soldered board, manual relay and power sketches, LTspice circuit, Activities 1–5, Arduino v3, Drive, diagnostic and SOL-DEW programs and controller README |
| 06_BUILD_LOGS_AND_TIMELINE | May 15, 22 and 29, June 5 logs and calculation boards. The task tracker is a plan. Dated test results supersede it. |
| 04_ENGINEERING_RESEARCH_SOL_DEW | English and Spanish briefs on battery duty, cooling, water level, heaters and validation. Early 140 mA pump and one-panel assumptions differ from Version 2.0. |
| 03 · early records | 2020 English account and photos, initial proposal and diagram, benchmark projects, ideal operation, first report and general notes establish provenance and alternatives. |

The engineering attribution belongs to Grupo Homo Rodantes. The R2 carrier, revised layout assumptions, recalculations and interactive reconstruction were developed for this viewer.
