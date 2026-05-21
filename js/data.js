// ===================================
// CAPM Exam Prep - Complete Data
// All 10 Knowledge Areas with Content
// ===================================

const capmData = {
    domains: {
        integration: {
            name: "Integration Management",
            icon: "fa-puzzle-piece",
            description: "Processes and activities to identify, define, combine, unify, and coordinate various processes and project management activities.",
            
            content: {
                overview: `
                    <h3>Project Integration Management Overview</h3>
                    <p>Integration Management ensures that all project elements work together cohesively. It involves making trade-offs among competing objectives and alternatives to meet or exceed stakeholder needs and expectations.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Develop Project Charter</li>
                        <li>Develop Project Management Plan</li>
                        <li>Direct and Manage Project Work</li>
                        <li>Manage Project Knowledge</li>
                        <li>Monitor and Control Project Work</li>
                        <li>Perform Integrated Change Control</li>
                        <li>Close Project or Phase</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>1. Develop Project Charter</h3>
                    <p>The process of developing a document that formally authorizes the existence of a project and provides the project manager with authority to apply organizational resources.</p>
                    
                    <h3>2. Perform Integrated Change Control</h3>
                    <p>The process of reviewing all change requests, approving changes, and managing changes to deliverables and organizational process assets.</p>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>Real-World Example</h4>
                        <p><strong>Scenario:</strong> A software development project needs to integrate changes from multiple stakeholders.</p>
                        <p><strong>Integration Management in Action:</strong></p>
                        <ul>
                            <li>Project Charter authorizes the project manager to allocate resources</li>
                            <li>Change Control Board reviews all change requests</li>
                            <li>Impact analysis performed before approving changes</li>
                        </ul>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Thinking the project manager creates the project charter
                                <br><strong>Reality:</strong> The sponsor or initiator creates it, not the PM</li>
                            <li><strong>Trap:</strong> Believing all changes must be approved
                                <br><strong>Reality:</strong> Only changes to baselines require formal approval</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>Project Charter:</strong> Authorizes project, names PM, high-level requirements</li>
                            <li><strong>PM Plan:</strong> How project will be executed, monitored, controlled, closed</li>
                            <li><strong>Change Control:</strong> Evaluate → Approve/Reject → Update → Communicate</li>
                        </ul>
                    </div>
                `
            }
        },
        
        scope: {
            name: "Scope Management",
            icon: "fa-bullseye",
            description: "Processes to ensure the project includes all the work required, and only the work required.",
            
            content: {
                overview: `
                    <h3>Project Scope Management Overview</h3>
                    <p>Scope Management defines and controls what is and is not included in the project.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Plan Scope Management</li>
                        <li>Collect Requirements</li>
                        <li>Define Scope</li>
                        <li>Create WBS</li>
                        <li>Validate Scope</li>
                        <li>Control Scope</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>Work Breakdown Structure (WBS)</h3>
                    <p>A hierarchical decomposition of the total scope of work.</p>
                    
                    <h3>Scope Baseline</h3>
                    <p>Consists of: Project Scope Statement, WBS, WBS Dictionary</p>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>Scope Creep Example</h4>
                        <p><strong>Original Scope:</strong> Build a basic e-commerce website</p>
                        <p><strong>Scope Creep:</strong> Client requests additional features not in original scope</p>
                        <p><strong>Proper Response:</strong> Use Integrated Change Control process</p>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Confusing Validate Scope with Quality Control
                                <br><strong>Reality:</strong> Validate Scope = customer acceptance; QC = correctness</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>Product Scope:</strong> Features of the product</li>
                            <li><strong>Project Scope:</strong> Work to deliver the product</li>
                            <li><strong>WBS:</strong> 100% of project work</li>
                        </ul>
                    </div>
                `
            }
        },
        
        schedule: {
            name: "Schedule Management",
            icon: "fa-clock",
            description: "Processes required to manage the timely completion of the project.",
            
            content: {
                overview: `
                    <h3>Project Schedule Management Overview</h3>
                    <p>Schedule Management ensures the project is completed on time.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Plan Schedule Management</li>
                        <li>Define Activities</li>
                        <li>Sequence Activities</li>
                        <li>Estimate Activity Durations</li>
                        <li>Develop Schedule</li>
                        <li>Control Schedule</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>Critical Path Method (CPM)</h3>
                    <p>The longest path through a project, determining shortest possible duration.</p>
                    
                    <div class="formula-box">
                        <h4>Key Formulas:</h4>
                        <p><strong>Float = LS - ES or LF - EF</strong></p>
                        <p><strong>EF = ES + Duration</strong></p>
                        <p><strong>LS = LF - Duration</strong></p>
                        <p><strong>Critical Path:</strong> Activities with zero float</p>
                    </div>
                    
                    <h3>Three-Point Estimating</h3>
                    <div class="formula-box">
                        <p><strong>PERT:</strong> (O + 4M + P) / 6</p>
                        <p><strong>Standard Deviation:</strong> (P - O) / 6</p>
                    </div>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>Critical Path Example</h4>
                        <p>Path A-B-D = 12 days (Critical Path)</p>
                        <p>Path A-C-D = 10 days (2 days float)</p>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Thinking critical path has most activities
                                <br><strong>Reality:</strong> It's the longest duration path</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>Float = 0:</strong> On critical path</li>
                            <li><strong>Crashing:</strong> Add resources (increases cost)</li>
                            <li><strong>Fast Tracking:</strong> Parallel activities (increases risk)</li>
                        </ul>
                    </div>
                `
            }
        },
        
        cost: {
            name: "Cost Management",
            icon: "fa-dollar-sign",
            description: "Processes involved in planning, estimating, budgeting, and controlling costs.",
            
            content: {
                overview: `
                    <h3>Project Cost Management Overview</h3>
                    <p>Cost Management ensures the project is completed within approved budget.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Plan Cost Management</li>
                        <li>Estimate Costs</li>
                        <li>Determine Budget</li>
                        <li>Control Costs</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>Earned Value Management (EVM)</h3>
                    
                    <div class="formula-box">
                        <h4>Key EVM Formulas:</h4>
                        <p><strong>CV = EV - AC</strong> (Positive = Under budget)</p>
                        <p><strong>SV = EV - PV</strong> (Positive = Ahead of schedule)</p>
                        <p><strong>CPI = EV / AC</strong> (>1 = Under budget)</p>
                        <p><strong>SPI = EV / PV</strong> (>1 = Ahead of schedule)</p>
                        <p><strong>EAC = BAC / CPI</strong></p>
                        <p><strong>ETC = EAC - AC</strong></p>
                        <p><strong>VAC = BAC - EAC</strong></p>
                    </div>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>EVM Example</h4>
                        <p>BAC = $100,000, PV = $50,000, EV = $45,000, AC = $52,000</p>
                        <p>CV = -$7,000 (over budget)</p>
                        <p>CPI = 0.87 (getting $0.87 per $1)</p>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Confusing CV and SV signs
                                <br><strong>Reality:</strong> Positive = good for both</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>CPI < 1:</strong> Over budget</li>
                            <li><strong>SPI < 1:</strong> Behind schedule</li>
                            <li><strong>EV:</strong> Star of EVM formulas</li>
                        </ul>
                    </div>
                `
            }
        },
        
        quality: {
            name: "Quality Management",
            icon: "fa-check-circle",
            description: "Processes for incorporating quality policy regarding planning, managing, and controlling quality.",
            
            content: {
                overview: `
                    <h3>Project Quality Management Overview</h3>
                    <p>Quality Management ensures the project satisfies needs.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Plan Quality Management</li>
                        <li>Manage Quality</li>
                        <li>Control Quality</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>Cost of Quality</h3>
                    <p><strong>Prevention over Inspection!</strong></p>
                    
                    <h3>Quality Tools</h3>
                    <ul>
                        <li>Cause and Effect Diagram (Fishbone)</li>
                        <li>Pareto Chart (80/20 rule)</li>
                        <li>Control Charts (UCL, LCL, Rule of Seven)</li>
                    </ul>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>Quality Example</h4>
                        <p>Use Pareto Chart: 80% of defects from 20% of modules</p>
                        <p>Focus improvement on critical modules</p>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Thinking quality and grade are same
                                <br><strong>Reality:</strong> Low grade can be OK; low quality never is</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>Gold Plating:</strong> Adding unrequested features (bad!)</li>
                            <li><strong>Prevention:</strong> Better than inspection</li>
                            <li><strong>Manage Quality:</strong> Process/QA</li>
                            <li><strong>Control Quality:</strong> Product/QC</li>
                        </ul>
                    </div>
                `
            }
        },
        
        resource: {
            name: "Resource Management",
            icon: "fa-users",
            description: "Processes to identify, acquire, and manage resources needed for project completion.",
            
            content: {
                overview: `
                    <h3>Project Resource Management Overview</h3>
                    <p>Resource Management ensures effective use of people and physical resources.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Plan Resource Management</li>
                        <li>Estimate Activity Resources</li>
                        <li>Acquire Resources</li>
                        <li>Develop Team</li>
                        <li>Manage Team</li>
                        <li>Control Resources</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>Team Development (Tuckman)</h3>
                    <ul>
                        <li><strong>Forming:</strong> Team meets, polite</li>
                        <li><strong>Storming:</strong> Conflict, competition</li>
                        <li><strong>Norming:</strong> Cooperation, trust</li>
                        <li><strong>Performing:</strong> High performance</li>
                        <li><strong>Adjourning:</strong> Project completion</li>
                    </ul>
                    
                    <h3>Conflict Resolution</h3>
                    <ul>
                        <li><strong>Collaborate:</strong> Win-win (best)</li>
                        <li><strong>Compromise:</strong> Lose-lose</li>
                        <li><strong>Force:</strong> Win-lose</li>
                        <li><strong>Withdraw:</strong> Avoid</li>
                    </ul>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>Team Conflict Example</h4>
                        <p><strong>Best Response:</strong> Collaborate - bring team together, find win-win solution</p>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Thinking storming is bad
                                <br><strong>Reality:</strong> It's normal and necessary</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>RACI:</strong> Responsible, Accountable, Consult, Inform</li>
                            <li><strong>Best Conflict Resolution:</strong> Collaborate</li>
                            <li><strong>Maslow:</strong> Hierarchy of needs</li>
                        </ul>
                    </div>
                `
            }
        },
        
        communication: {
            name: "Communication Management",
            icon: "fa-comments",
            description: "Processes to ensure timely and appropriate information flow.",
            
            content: {
                overview: `
                    <h3>Project Communication Management Overview</h3>
                    <p>Communication Management ensures effective information flow.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Plan Communications Management</li>
                        <li>Manage Communications</li>
                        <li>Monitor Communications</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>Communication Channels</h3>
                    <div class="formula-box">
                        <p><strong>Channels = n(n-1)/2</strong></p>
                        <p>5 stakeholders = 10 channels</p>
                        <p>10 stakeholders = 45 channels</p>
                    </div>
                    
                    <h3>Communication Methods</h3>
                    <ul>
                        <li><strong>Interactive:</strong> Real-time (meetings)</li>
                        <li><strong>Push:</strong> Sent to recipients (emails)</li>
                        <li><strong>Pull:</strong> Access when needed (intranet)</li>
                    </ul>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>Communication Example</h4>
                        <p>PM spends 90% of time communicating</p>
                        <p>Tailor message to audience</p>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Forgetting PM in channel count
                                <br><strong>Reality:</strong> PM is a stakeholder</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>Channels:</strong> n(n-1)/2</li>
                            <li><strong>90% of PM time:</strong> Communicating</li>
                            <li><strong>Active Listening:</strong> Critical skill</li>
                        </ul>
                    </div>
                `
            }
        },
        
        risk: {
            name: "Risk Management",
            icon: "fa-exclamation-triangle",
            description: "Processes of conducting risk management planning, identification, analysis, and response.",
            
            content: {
                overview: `
                    <h3>Project Risk Management Overview</h3>
                    <p>Risk Management increases probability of positive events and decreases negative events.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Plan Risk Management</li>
                        <li>Identify Risks</li>
                        <li>Perform Qualitative Risk Analysis</li>
                        <li>Perform Quantitative Risk Analysis</li>
                        <li>Plan Risk Responses</li>
                        <li>Implement Risk Responses</li>
                        <li>Monitor Risks</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>Risk Response Strategies</h3>
                    <p><strong>Threats (Negative):</strong></p>
                    <ul>
                        <li><strong>Avoid:</strong> Eliminate threat</li>
                        <li><strong>Mitigate:</strong> Reduce probability/impact</li>
                        <li><strong>Transfer:</strong> Shift to third party</li>
                        <li><strong>Accept:</strong> Do nothing</li>
                    </ul>
                    <p><strong>Opportunities (Positive):</strong></p>
                    <ul>
                        <li><strong>Exploit:</strong> Ensure it happens</li>
                        <li><strong>Enhance:</strong> Increase probability/impact</li>
                        <li><strong>Share:</strong> Partner with third party</li>
                        <li><strong>Accept:</strong> Take advantage if occurs</li>
                    </ul>
                    
                    <h3>Expected Monetary Value (EMV)</h3>
                    <div class="formula-box">
                        <p><strong>EMV = Probability × Impact</strong></p>
                        <p>Example: 30% chance of $10,000 loss = -$3,000 EMV</p>
                    </div>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>Risk Example</h4>
                        <p><strong>Threat:</strong> Key developer might leave</p>
                        <p><strong>Mitigate:</strong> Cross-train team members</p>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Thinking all risks are negative
                                <br><strong>Reality:</strong> Opportunities are positive risks</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>Risk Register:</strong> Documents all risks</li>
                            <li><strong>Contingency Reserve:</strong> For known risks</li>
                            <li><strong>Management Reserve:</strong> For unknown risks</li>
                        </ul>
                    </div>
                `
            }
        },
        
        procurement: {
            name: "Procurement Management",
            icon: "fa-shopping-cart",
            description: "Processes to purchase or acquire products, services, or results from outside the project team.",
            
            content: {
                overview: `
                    <h3>Project Procurement Management Overview</h3>
                    <p>Procurement Management manages contracts and purchasing.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Plan Procurement Management</li>
                        <li>Conduct Procurements</li>
                        <li>Control Procurements</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>Contract Types</h3>
                    <ul>
                        <li><strong>Fixed Price (FP):</strong> Seller risk, buyer certainty</li>
                        <li><strong>Cost Plus (CP):</strong> Buyer risk, seller certainty</li>
                        <li><strong>Time & Materials (T&M):</strong> Shared risk</li>
                    </ul>
                    
                    <h3>Make or Buy Analysis</h3>
                    <p>Decide whether to make internally or buy externally</p>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>Contract Example</h4>
                        <p><strong>Fixed Price:</strong> Best when scope is clear</p>
                        <p><strong>Cost Plus:</strong> Best when scope is uncertain</p>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Thinking FP is always best
                                <br><strong>Reality:</strong> Depends on situation and risk tolerance</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>FP:</strong> Seller bears risk</li>
                            <li><strong>CP:</strong> Buyer bears risk</li>
                            <li><strong>SOW:</strong> Statement of Work</li>
                        </ul>
                    </div>
                `
            }
        },
        
        stakeholder: {
            name: "Stakeholder Management",
            icon: "fa-handshake",
            description: "Processes to identify stakeholders and manage their engagement throughout the project.",
            
            content: {
                overview: `
                    <h3>Project Stakeholder Management Overview</h3>
                    <p>Stakeholder Management identifies and manages stakeholder expectations.</p>
                    
                    <h4>Key Processes:</h4>
                    <ul>
                        <li>Identify Stakeholders</li>
                        <li>Plan Stakeholder Engagement</li>
                        <li>Manage Stakeholder Engagement</li>
                        <li>Monitor Stakeholder Engagement</li>
                    </ul>
                `,
                
                keyProcesses: `
                    <h3>Power/Interest Grid</h3>
                    <ul>
                        <li><strong>High Power, High Interest:</strong> Manage Closely</li>
                        <li><strong>High Power, Low Interest:</strong> Keep Satisfied</li>
                        <li><strong>Low Power, High Interest:</strong> Keep Informed</li>
                        <li><strong>Low Power, Low Interest:</strong> Monitor</li>
                    </ul>
                    
                    <h3>Stakeholder Register</h3>
                    <p>Documents stakeholder information, interests, and influence</p>
                `,
                
                examples: `
                    <div class="example-box">
                        <h4>Stakeholder Example</h4>
                        <p><strong>CEO:</strong> High power, low interest - Keep satisfied</p>
                        <p><strong>Project Sponsor:</strong> High power, high interest - Manage closely</p>
                    </div>
                `,
                
                examTraps: `
                    <div class="trap-box">
                        <h4>⚠️ Common Exam Traps</h4>
                        <ul>
                            <li><strong>Trap:</strong> Ignoring low-power stakeholders
                                <br><strong>Reality:</strong> All stakeholders need appropriate engagement</li>
                        </ul>
                    </div>
                `,
                
                cheatSheet: `
                    <div class="cheat-sheet">
                        <h4>📝 Quick Reference</h4>
                        <ul>
                            <li><strong>Stakeholder:</strong> Anyone affected by project</li>
                            <li><strong>Engagement:</strong> Continuous throughout project</li>
                            <li><strong>Power/Interest Grid:</strong> Prioritization tool</li>
                        </ul>
                    </div>
                `
            }
        }
    }
};

// ===================================
// Quiz Questions Database
// ===================================

const quizQuestions = [
    // Integration Management Questions
    {
        id: 1,
        domain: "integration",
        difficulty: "easy",
        question: "Who is responsible for creating the project charter?",
        options: [
            "Project Manager",
            "Project Sponsor or Initiator",
            "Project Team",
            "Stakeholders"
        ],
        correct: 1,
        explanation: "The project charter is created by the project sponsor or initiator, not the project manager. The charter formally authorizes the project and gives the PM authority to use organizational resources."
    },
    {
        id: 2,
        domain: "integration",
        difficulty: "medium",
        question: "What is the primary purpose of Integrated Change Control?",
        options: [
            "To prevent all changes to the project",
            "To review, approve, and manage changes systematically",
            "To speed up project delivery",
            "To reduce project costs"
        ],
        correct: 1,
        explanation: "Integrated Change Control is about managing changes systematically, not preventing them. It ensures changes are evaluated for impact before approval."
    },
    {
        id: 3,
        domain: "scope",
        difficulty: "easy",
        question: "What does WBS stand for?",
        options: [
            "Work Breakdown Structure",
            "Work Building System",
            "Weekly Business Schedule",
            "Work Budget Statement"
        ],
        correct: 0,
        explanation: "WBS stands for Work Breakdown Structure, which is a hierarchical decomposition of the total scope of work to be carried out by the project team."
    },
    {
        id: 4,
        domain: "scope",
        difficulty: "medium",
        question: "What is the difference between Validate Scope and Control Quality?",
        options: [
            "They are the same process",
            "Validate Scope is about customer acceptance; Control Quality is about correctness",
            "Validate Scope is done first",
            "Control Quality is more important"
        ],
        correct: 1,
        explanation: "Validate Scope focuses on obtaining formal acceptance of deliverables from the customer, while Control Quality focuses on ensuring deliverables are correct and meet quality standards."
    },
    {
        id: 5,
        domain: "schedule",
        difficulty: "medium",
        question: "What is the critical path in a project?",
        options: [
            "The path with the most activities",
            "The path with the highest cost",
            "The longest duration path determining the shortest project completion time",
            "The path chosen by the project manager"
        ],
        correct: 2,
        explanation: "The critical path is the sequence of activities that represents the longest path through a project, which determines the shortest possible project duration. Activities on the critical path have zero float."
    },
    {
        id: 6,
        domain: "schedule",
        difficulty: "hard",
        question: "Using PERT, if Optimistic=2 days, Most Likely=5 days, Pessimistic=14 days, what is the estimated duration?",
        options: [
            "5 days",
            "6 days",
            "7 days",
            "8 days"
        ],
        correct: 1,
        explanation: "PERT formula: (O + 4M + P) / 6 = (2 + 4(5) + 14) / 6 = (2 + 20 + 14) / 6 = 36 / 6 = 6 days"
    },
    {
        id: 7,
        domain: "cost",
        difficulty: "medium",
        question: "If EV=$45,000 and AC=$52,000, what is the Cost Variance (CV)?",
        options: [
            "$7,000 (over budget)",
            "-$7,000 (over budget)",
            "$7,000 (under budget)",
            "-$7,000 (under budget)"
        ],
        correct: 1,
        explanation: "CV = EV - AC = $45,000 - $52,000 = -$7,000. A negative CV means the project is over budget."
    },
    {
        id: 8,
        domain: "cost",
        difficulty: "hard",
        question: "If CPI=0.87, what does this indicate?",
        options: [
            "Project is 87% complete",
            "Project is getting $0.87 value for every $1 spent (over budget)",
            "Project is under budget",
            "Project is ahead of schedule"
        ],
        correct: 1,
        explanation: "CPI (Cost Performance Index) = EV/AC. A CPI of 0.87 means you're getting $0.87 of value for every $1 spent, indicating the project is over budget. CPI > 1 is good, CPI < 1 is bad."
    },
    {
        id: 9,
        domain: "quality",
        difficulty: "easy",
        question: "What is the key principle of quality management?",
        options: [
            "Inspection over prevention",
            "Prevention over inspection",
            "Quality is expensive",
            "Quality is the PM's responsibility only"
        ],
        correct: 1,
        explanation: "Prevention over inspection is a fundamental quality principle. It's more cost-effective to prevent defects than to find and fix them through inspection."
    },
    {
        id: 10,
        domain: "quality",
        difficulty: "medium",
        question: "What does the Rule of Seven in control charts indicate?",
        options: [
            "Seven defects found",
            "Seven consecutive points on one side of the mean",
            "Seven quality checks required",
            "Seven days of testing"
        ],
        correct: 1,
        explanation: "The Rule of Seven states that if seven consecutive data points fall on one side of the mean, the process should be investigated for assignable causes, even if all points are within control limits."
    },
    {
        id: 11,
        domain: "resource",
        difficulty: "easy",
        question: "What are the five stages of team development according to Tuckman?",
        options: [
            "Start, Build, Work, Finish, Close",
            "Forming, Storming, Norming, Performing, Adjourning",
            "Plan, Execute, Monitor, Control, Close",
            "Initiate, Plan, Execute, Monitor, Close"
        ],
        correct: 1,
        explanation: "Tuckman's model includes: Forming (team meets), Storming (conflict), Norming (cooperation), Performing (high performance), and Adjourning (disbanding)."
    },
    {
        id: 12,
        domain: "resource",
        difficulty: "medium",
        question: "Which conflict resolution technique is considered best for long-term results?",
        options: [
            "Forcing",
            "Withdrawing",
            "Compromising",
            "Collaborating"
        ],
        correct: 3,
        explanation: "Collaborating (problem-solving) is the best technique as it leads to win-win solutions and addresses the root cause of conflict, providing the best long-term results."
    },
    {
        id: 13,
        domain: "communication",
        difficulty: "medium",
        question: "How many communication channels exist in a project with 6 stakeholders?",
        options: [
            "6",
            "12",
            "15",
            "30"
        ],
        correct: 2,
        explanation: "Communication channels = n(n-1)/2 = 6(5)/2 = 15 channels. This formula shows how communication complexity increases with team size."
    },
    {
        id: 14,
        domain: "communication",
        difficulty: "easy",
        question: "What percentage of a project manager's time is typically spent on communication?",
        options: [
            "50%",
            "70%",
            "90%",
            "100%"
        ],
        correct: 2,
        explanation: "Project managers spend approximately 90% of their time communicating with team members, stakeholders, sponsors, and other parties."
    },
    {
        id: 15,
        domain: "risk",
        difficulty: "medium",
        question: "Which risk response strategy is used for positive risks (opportunities)?",
        options: [
            "Mitigate",
            "Avoid",
            "Exploit",
            "Transfer"
        ],
        correct: 2,
        explanation: "Exploit is used for opportunities to ensure the positive risk definitely occurs. Other opportunity strategies include Enhance, Share, and Accept."
    },
    {
        id: 16,
        domain: "risk",
        difficulty: "hard",
        question: "If a risk has a 30% probability of occurring and would cost $10,000, what is the Expected Monetary Value (EMV)?",
        options: [
            "$3,000",
            "-$3,000",
            "$7,000",
            "-$7,000"
        ],
        correct: 1,
        explanation: "EMV = Probability × Impact = 0.30 × (-$10,000) = -$3,000. The negative sign indicates this is a threat (cost)."
    },
    {
        id: 17,
        domain: "procurement",
        difficulty: "medium",
        question: "In which contract type does the seller bear the most risk?",
        options: [
            "Cost Plus Fixed Fee (CPFF)",
            "Time and Materials (T&M)",
            "Fixed Price (FP)",
            "Cost Plus Incentive Fee (CPIF)"
        ],
        correct: 2,
        explanation: "In Fixed Price contracts, the seller bears the most risk because they must complete the work for the agreed price regardless of their actual costs."
    },
    {
        id: 18,
        domain: "procurement",
        difficulty: "easy",
        question: "What does SOW stand for in procurement?",
        options: [
            "Scope of Work",
            "Statement of Work",
            "Summary of Work",
            "Schedule of Work"
        ],
        correct: 1,
        explanation: "SOW stands for Statement of Work, which describes the products, services, or results to be provided by the seller."
    },
    {
        id: 19,
        domain: "stakeholder",
        difficulty: "medium",
        question: "According to the Power/Interest Grid, how should you manage stakeholders with high power and high interest?",
        options: [
            "Monitor",
            "Keep Informed",
            "Keep Satisfied",
            "Manage Closely"
        ],
        correct: 3,
        explanation: "Stakeholders with high power and high interest should be managed closely as they have both the ability and desire to influence the project significantly."
    },
    {
        id: 20,
        domain: "stakeholder",
        difficulty: "easy",
        question: "When should stakeholder identification occur?",
        options: [
            "Only at project start",
            "Only during planning",
            "Continuously throughout the project",
            "Only when problems arise"
        ],
        correct: 2,
        explanation: "Stakeholder identification should occur continuously throughout the project as new stakeholders may emerge and existing stakeholders' interests may change."
    }
];

// ===================================
// Flashcards Database
// ===================================

const flashcards = [
    // Integration Management
    { id: 1, domain: "integration", front: "What is a Project Charter?", back: "A document that formally authorizes a project and provides the PM with authority to apply organizational resources." },
    { id: 2, domain: "integration", front: "What is Integrated Change Control?", back: "The process of reviewing all change requests, approving changes, and managing changes to deliverables and organizational process assets." },
    { id: 3, domain: "integration", front: "Who creates the Project Charter?", back: "The project sponsor or initiator, NOT the project manager." },
    
    // Scope Management
    { id: 4, domain: "scope", front: "What is a WBS?", back: "Work Breakdown Structure - A hierarchical decomposition of the total scope of work to be carried out by the project team." },
    { id: 5, domain: "scope", front: "What is Scope Creep?", back: "Uncontrolled expansion of product or project scope without adjustments to time, cost, and resources." },
    { id: 6, domain: "scope", front: "What is Gold Plating?", back: "Adding extra features or functionality that were not requested by the customer (should be avoided)." },
    { id: 7, domain: "scope", front: "Validate Scope vs Control Quality?", back: "Validate Scope = Customer acceptance of deliverables. Control Quality = Correctness of deliverables." },
    
    // Schedule Management
    { id: 8, domain: "schedule", front: "What is the Critical Path?", back: "The longest path through the project that determines the shortest possible project duration. Activities have zero float." },
    { id: 9, domain: "schedule", front: "Float Formula?", back: "Float (Slack) = LS - ES or LF - EF. Zero float means activity is on critical path." },
    { id: 10, domain: "schedule", front: "PERT Formula?", back: "(Optimistic + 4×Most Likely + Pessimistic) / 6" },
    { id: 11, domain: "schedule", front: "Crashing vs Fast Tracking?", back: "Crashing = Add resources (increases cost). Fast Tracking = Do activities in parallel (increases risk)." },
    
    // Cost Management
    { id: 12, domain: "cost", front: "Cost Variance (CV) Formula?", back: "CV = EV - AC. Positive = Under budget, Negative = Over budget." },
    { id: 13, domain: "cost", front: "Schedule Variance (SV) Formula?", back: "SV = EV - PV. Positive = Ahead of schedule, Negative = Behind schedule." },
    { id: 14, domain: "cost", front: "CPI Formula?", back: "CPI = EV / AC. CPI > 1 = Under budget, CPI < 1 = Over budget." },
    { id: 15, domain: "cost", front: "SPI Formula?", back: "SPI = EV / PV. SPI > 1 = Ahead of schedule, SPI < 1 = Behind schedule." },
    { id: 16, domain: "cost", front: "EAC Formula?", back: "EAC = BAC / CPI (for typical variances)" },
    { id: 17, domain: "cost", front: "What is EV in EVM?", back: "Earned Value - The value of work actually completed. It's the star of all EVM formulas!" },
    
    // Quality Management
    { id: 18, domain: "quality", front: "Prevention vs Inspection?", back: "Prevention over Inspection! It's more cost-effective to prevent defects than to find and fix them." },
    { id: 19, domain: "quality", front: "Quality vs Grade?", back: "Quality = Degree requirements are fulfilled. Grade = Category of technical characteristics. Low quality is always a problem; low grade may not be." },
    { id: 20, domain: "quality", front: "Rule of Seven?", back: "Seven consecutive points on one side of the mean in a control chart indicates the process should be investigated." },
    { id: 21, domain: "quality", front: "Pareto Chart?", back: "80/20 rule - 80% of problems come from 20% of causes. Used to prioritize issues." },
    
    // Resource Management
    { id: 22, domain: "resource", front: "Tuckman's 5 Stages?", back: "Forming → Storming → Norming → Performing → Adjourning" },
    { id: 23, domain: "resource", front: "Best Conflict Resolution?", back: "Collaborate (Problem-Solve) - Win-win solution, addresses root cause, best for long-term." },
    { id: 24, domain: "resource", front: "Maslow's Hierarchy?", back: "Physiological → Safety → Social → Esteem → Self-actualization" },
    { id: 25, domain: "resource", front: "What is RACI?", back: "Responsible, Accountable, Consult, Inform - Used in responsibility assignment matrix." },
    
    // Communication Management
    { id: 26, domain: "communication", front: "Communication Channels Formula?", back: "n(n-1)/2 where n = number of stakeholders" },
    { id: 27, domain: "communication", front: "PM Communication Time?", back: "Project managers spend approximately 90% of their time communicating." },
    { id: 28, domain: "communication", front: "Communication Methods?", back: "Interactive (real-time), Push (sent to recipients), Pull (accessed when needed)" },
    { id: 29, domain: "communication", front: "Active Listening?", back: "Acknowledge, clarify, and confirm understanding. Critical PM skill." },
    
    // Risk Management
    { id: 30, domain: "risk", front: "Threat Response Strategies?", back: "Avoid, Mitigate, Transfer, Accept" },
    { id: 31, domain: "risk", front: "Opportunity Response Strategies?", back: "Exploit, Enhance, Share, Accept" },
    { id: 32, domain: "risk", front: "EMV Formula?", back: "Expected Monetary Value = Probability × Impact" },
    { id: 33, domain: "risk", front: "Contingency vs Management Reserve?", back: "Contingency = For known risks (known unknowns). Management Reserve = For unknown risks (unknown unknowns)." },
    
    // Procurement Management
    { id: 34, domain: "procurement", front: "Fixed Price Contract?", back: "Seller bears the risk. Best when scope is well-defined. Buyer has cost certainty." },
    { id: 35, domain: "procurement", front: "Cost Plus Contract?", back: "Buyer bears the risk. Best when scope is uncertain. Seller has cost certainty." },
    { id: 36, domain: "procurement", front: "Time & Materials Contract?", back: "Hybrid contract. Risk is shared between buyer and seller." },
    
    // Stakeholder Management
    { id: 37, domain: "stakeholder", front: "Power/Interest Grid?", back: "High Power + High Interest = Manage Closely. High Power + Low Interest = Keep Satisfied. Low Power + High Interest = Keep Informed. Low Power + Low Interest = Monitor." },
    { id: 38, domain: "stakeholder", front: "When to Identify Stakeholders?", back: "Continuously throughout the project, not just at the beginning." },
    { id: 39, domain: "stakeholder", front: "What is a Stakeholder?", back: "Anyone who is affected by or can affect the project." },
    { id: 40, domain: "stakeholder", front: "Stakeholder Register?", back: "Documents stakeholder identification information, assessment, and classification." }
];

// ===================================
// Gamification Data
// ===================================

const badges = [
    { id: 1, name: "First Steps", icon: "fa-shoe-prints", description: "Complete your first learning module", requirement: "complete_1_module", points: 50 },
    { id: 2, name: "Knowledge Seeker", icon: "fa-book-reader", description: "Complete 5 learning modules", requirement: "complete_5_modules", points: 100 },
    { id: 3, name: "Domain Master", icon: "fa-crown", description: "Complete all modules in one domain", requirement: "complete_1_domain", points: 200 },
    { id: 4, name: "Quiz Novice", icon: "fa-question", description: "Take your first quiz", requirement: "take_1_quiz", points: 50 },
    { id: 5, name: "Quiz Expert", icon: "fa-brain", description: "Score 90% or higher on a quiz", requirement: "quiz_90_percent", points: 150 },
    { id: 6, name: "Perfect Score", icon: "fa-trophy", description: "Get 100% on any quiz", requirement: "quiz_100_percent", points: 250 },
    { id: 7, name: "Flashcard Fan", icon: "fa-layer-group", description: "Review 50 flashcards", requirement: "review_50_cards", points: 100 },
    { id: 8, name: "Memory Master", icon: "fa-brain", description: "Master 100 flashcards", requirement: "master_100_cards", points: 300 },
    { id: 9, name: "Mock Exam Taker", icon: "fa-clipboard-check", description: "Complete a mock exam", requirement: "complete_mock_exam", points: 200 },
    { id: 10, name: "Exam Ready", icon: "fa-graduation-cap", description: "Score 70% or higher on mock exam", requirement: "mock_exam_70_percent", points: 500 },
    { id: 11, name: "Study Planner", icon: "fa-calendar-check", description: "Start a study plan", requirement: "start_study_plan", points: 100 },
    { id: 12, name: "Consistent Learner", icon: "fa-fire", description: "Study for 7 consecutive days", requirement: "7_day_streak", points: 300 },
    { id: 13, name: "CAPM Champion", icon: "fa-medal", description: "Complete all domains with 80%+ average", requirement: "all_domains_80_percent", points: 1000 }
];

const levels = [
    { level: 1, name: "Beginner", minPoints: 0, maxPoints: 499 },
    { level: 2, name: "Learner", minPoints: 500, maxPoints: 999 },
    { level: 3, name: "Practitioner", minPoints: 1000, maxPoints: 1999 },
    { level: 4, name: "Advanced", minPoints: 2000, maxPoints: 3499 },
    { level: 5, name: "Expert", minPoints: 3500, maxPoints: 4999 },
    { level: 6, name: "Master", minPoints: 5000, maxPoints: 7499 },
    { level: 7, name: "Exam Ready", minPoints: 7500, maxPoints: Infinity }
];

// ===================================
// Study Plans
// ===================================

const studyPlans = {
    "7day": {
        name: "7-Day Intensive Sprint",
        duration: 7,
        description: "Fast-paced preparation for quick learners",
        dailyHours: "2-3 hours",
        days: [
            {
                day: 1,
                title: "Foundation & Integration",
                tasks: [
                    { type: "learn", domain: "integration", title: "Study Integration Management" },
                    { type: "learn", domain: "scope", title: "Study Scope Management" },
                    { type: "quiz", domain: "integration", title: "Integration Quiz (10 questions)" },
                    { type: "flashcards", count: 10, title: "Review 10 flashcards" }
                ]
            },
            {
                day: 2,
                title: "Time & Cost",
                tasks: [
                    { type: "learn", domain: "schedule", title: "Study Schedule Management" },
                    { type: "learn", domain: "cost", title: "Study Cost Management & EVM" },
                    { type: "quiz", domain: "schedule", title: "Schedule Quiz" },
                    { type: "quiz", domain: "cost", title: "Cost & EVM Quiz" }
                ]
            },
            {
                day: 3,
                title: "Quality & Resources",
                tasks: [
                    { type: "learn", domain: "quality", title: "Study Quality Management" },
                    { type: "learn", domain: "resource", title: "Study Resource Management" },
                    { type: "quiz", domain: "quality", title: "Quality Quiz" },
                    { type: "flashcards", count: 15, title: "Review 15 flashcards" }
                ]
            },
            {
                day: 4,
                title: "Communication & Risk",
                tasks: [
                    { type: "learn", domain: "communication", title: "Study Communication Management" },
                    { type: "learn", domain: "risk", title: "Study Risk Management" },
                    { type: "quiz", domain: "communication", title: "Communication Quiz" },
                    { type: "quiz", domain: "risk", title: "Risk Quiz" }
                ]
            },
            {
                day: 5,
                title: "Procurement & Stakeholders",
                tasks: [
                    { type: "learn", domain: "procurement", title: "Study Procurement Management" },
                    { type: "learn", domain: "stakeholder", title: "Study Stakeholder Management" },
                    { type: "quiz", domain: "all", title: "Mixed Domain Quiz (20 questions)" },
                    { type: "flashcards", count: 20, title: "Review 20 flashcards" }
                ]
            },
            {
                day: 6,
                title: "Review & Practice",
                tasks: [
                    { type: "review", title: "Review all weak areas" },
                    { type: "quiz", domain: "all", title: "Comprehensive Quiz (30 questions)" },
                    { type: "flashcards", count: 30, title: "Review all flashcards" }
                ]
            },
            {
                day: 7,
                title: "Mock Exam",
                tasks: [
                    { type: "exam", title: "Full Mock Exam (100 questions)" },
                    { type: "review", title: "Review incorrect answers" },
                    { type: "final", title: "Final preparation & confidence building" }
                ]
            }
        ]
    },
    "14day": {
        name: "14-Day Comprehensive Sprint",
        duration: 14,
        description: "Balanced approach with thorough coverage",
        dailyHours: "1-2 hours",
        days: [
            {
                day: 1,
                title: "Project Integration Management",
                tasks: [
                    { type: "learn", domain: "integration", title: "Study Integration Management thoroughly" },
                    { type: "quiz", domain: "integration", title: "Integration Quiz (Easy)" },
                    { type: "flashcards", count: 5, title: "Review Integration flashcards" }
                ]
            },
            {
                day: 2,
                title: "Project Scope Management",
                tasks: [
                    { type: "learn", domain: "scope", title: "Study Scope Management & WBS" },
                    { type: "quiz", domain: "scope", title: "Scope Quiz (Easy & Medium)" },
                    { type: "flashcards", count: 5, title: "Review Scope flashcards" }
                ]
            },
            {
                day: 3,
                title: "Project Schedule Management - Part 1",
                tasks: [
                    { type: "learn", domain: "schedule", title: "Study Schedule concepts & Critical Path" },
                    { type: "practice", title: "Practice CPM calculations" },
                    { type: "flashcards", count: 5, title: "Review Schedule flashcards" }
                ]
            },
            {
                day: 4,
                title: "Project Schedule Management - Part 2",
                tasks: [
                    { type: "learn", domain: "schedule", title: "Study PERT & Schedule compression" },
                    { type: "quiz", domain: "schedule", title: "Schedule Quiz (All levels)" },
                    { type: "practice", title: "Practice PERT calculations" }
                ]
            },
            {
                day: 5,
                title: "Project Cost Management - Part 1",
                tasks: [
                    { type: "learn", domain: "cost", title: "Study Cost Management basics" },
                    { type: "learn", domain: "cost", title: "Introduction to EVM" },
                    { type: "flashcards", count: 5, title: "Review Cost flashcards" }
                ]
            },
            {
                day: 6,
                title: "Project Cost Management - Part 2",
                tasks: [
                    { type: "practice", title: "Practice EVM calculations extensively" },
                    { type: "quiz", domain: "cost", title: "Cost & EVM Quiz (All levels)" },
                    { type: "review", title: "Review all EVM formulas" }
                ]
            },
            {
                day: 7,
                title: "Mid-Sprint Review",
                tasks: [
                    { type: "review", title: "Review all domains covered so far" },
                    { type: "quiz", domain: "all", title: "Mixed Quiz (20 questions)" },
                    { type: "flashcards", count: 20, title: "Review all flashcards learned" }
                ]
            },
            {
                day: 8,
                title: "Project Quality Management",
                tasks: [
                    { type: "learn", domain: "quality", title: "Study Quality Management & COQ" },
                    { type: "quiz", domain: "quality", title: "Quality Quiz" },
                    { type: "flashcards", count: 5, title: "Review Quality flashcards" }
                ]
            },
            {
                day: 9,
                title: "Project Resource Management",
                tasks: [
                    { type: "learn", domain: "resource", title: "Study Resource Management & Team Development" },
                    { type: "quiz", domain: "resource", title: "Resource Quiz" },
                    { type: "flashcards", count: 5, title: "Review Resource flashcards" }
                ]
            },
            {
                day: 10,
                title: "Project Communication Management",
                tasks: [
                    { type: "learn", domain: "communication", title: "Study Communication Management" },
                    { type: "practice", title: "Practice communication channels formula" },
                    { type: "quiz", domain: "communication", title: "Communication Quiz" }
                ]
            },
            {
                day: 11,
                title: "Project Risk Management",
                tasks: [
                    { type: "learn", domain: "risk", title: "Study Risk Management & Response Strategies" },
                    { type: "practice", title: "Practice EMV calculations" },
                    { type: "quiz", domain: "risk", title: "Risk Quiz" }
                ]
            },
            {
                day: 12,
                title: "Procurement & Stakeholder Management",
                tasks: [
                    { type: "learn", domain: "procurement", title: "Study Procurement Management" },
                    { type: "learn", domain: "stakeholder", title: "Study Stakeholder Management" },
                    { type: "quiz", domain: "all", title: "Mixed Quiz (25 questions)" }
                ]
            },
            {
                day: 13,
                title: "Comprehensive Review",
                tasks: [
                    { type: "review", title: "Review all 10 knowledge areas" },
                    { type: "flashcards", count: 40, title: "Review all flashcards" },
                    { type: "quiz", domain: "all", title: "Comprehensive Quiz (40 questions)" }
                ]
            },
            {
                day: 14,
                title: "Mock Exam & Final Prep",
                tasks: [
                    { type: "exam", title: "Full Mock Exam (100 questions)" },
                    { type: "review", title: "Analyze results & review weak areas" },
                    { type: "final", title: "Final confidence building" }
                ]
            }
        ]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = capmData;
}

// Made with Bob
