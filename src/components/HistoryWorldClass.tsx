import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Search,
  Filter,
  Download,
  Trash2,
  Star,
  Eye,
  Copy,
  Archive,
  Tags,
  Calendar,
  TrendingUp,
  BarChart3,
  FileText,
  Image,
  Video,
  Palette,
  MessageSquare,
  RefreshCw,
  SortAsc,
  Grid,
  List,
  Bookmark,
} from "lucide-react";

// Import our world-class components
import {
  Button,
  Card,
  Input,
  Badge,
  EmptyState,
  TabHeader,
  GradientText,
  ProgressBar,
} from "./ui/WorldClassComponents";

interface HistoryItem {
  id: string;
  title: string;
  type: 'text' | 'image' | 'video' | 'analytics' | 'strategy';
  content: string;
  platform: string;
  timestamp: Date;
  tags: string[];
  starred: boolean;
  views?: number;
  performance?: number;
  thumbnail?: string;
}

interface HistoryWorldClassProps {
  historyItems?: HistoryItem[];
  onViewItem?: (item: HistoryItem) => void;
  onDeleteItem?: (itemId: string) => void;
  onStarItem?: (itemId: string) => void;
  onExportItems?: (items: HistoryItem[]) => void;
}

const HistoryWorldClass: React.FC<HistoryWorldClassProps> = ({
  historyItems = [],
  onViewItem,
  onDeleteItem,
  onStarItem,
  onExportItems,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for demonstration
  const mockHistoryItems: HistoryItem[] = [
    {
      id: "1",
      title: "Viral TikTok Content Ideas",
      type: "text",
      content: "10 trending content ideas that are perfect for TikTok in 2024...",
      platform: "TikTok",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      tags: ["viral", "trending", "2024"],
      starred: true,
      views: 1250,
      performance: 87,
    },
    {
      id: "2", 
      title: "YouTube Analytics Report",
      type: "analytics",
      content: "Comprehensive analysis of channel performance...",
      platform: "YouTube",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      tags: ["analytics", "growth", "metrics"],
      starred: false,
      views: 890,
      performance: 92,
    },
    {
      id: "3",
      title: "Instagram Story Templates",
      type: "image",
      content: "Collection of 15 modern story templates...",
      platform: "Instagram",
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      tags: ["templates", "stories", "design"],
      starred: true,
      views: 2340,
      performance: 78,
    },
    {
      id: "4",
      title: "Content Strategy Q1 2024",
      type: "strategy",
      content: "Quarterly content planning and strategy document...",
      platform: "Multi-Platform",
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      tags: ["strategy", "planning", "q1"],
      starred: false,
      views: 567,
      performance: 94,
    },
    {
      id: "5",
      title: "Product Launch Video Script",
      type: "video",
      content: "Complete video script for upcoming product launch...",
      platform: "YouTube",
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      tags: ["video", "script", "launch"],
      starred: false,
      views: 445,
      performance: 85,
    },
  ];

  const displayItems = historyItems.length > 0 ? historyItems : mockHistoryItems;

  // Filter and sort items
  const filteredItems = useMemo(() => {
    let filtered = displayItems.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesType = selectedType === "all" || item.type === selectedType;
      const matchesPlatform = selectedPlatform === "all" || item.platform === selectedPlatform;
      
      return matchesSearch && matchesType && matchesPlatform;
    });

    // Sort items
    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
        break;
      case "oldest":
        filtered.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
        break;
      case "performance":
        filtered.sort((a, b) => (b.performance || 0) - (a.performance || 0));
        break;
      case "views":
        filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      case "alphabetical":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return filtered;
  }, [displayItems, searchQuery, selectedType, selectedPlatform, sortBy]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "text": return <FileText className="w-4 h-4" />;
      case "image": return <Image className="w-4 h-4" />;
      case "video": return <Video className="w-4 h-4" />;
      case "analytics": return <BarChart3 className="w-4 h-4" />;
      case "strategy": return <Palette className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "text": return "var(--brand-primary)";
      case "image": return "var(--brand-secondary)";
      case "video": return "#ef4444";
      case "analytics": return "var(--accent-cyan)";
      case "strategy": return "var(--color-success)";
      default: return "var(--text-tertiary)";
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return date.toLocaleDateString();
  };

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const selectAllItems = () => {
    setSelectedItems(filteredItems.map(item => item.id));
  };

  const clearSelection = () => {
    setSelectedItems([]);
  };

  if (filteredItems.length === 0 && searchQuery === "" && selectedType === "all") {
    return (
      <div className="space-y-8">
        <TabHeader
          title="Content History"
          subtitle="Your creative journey begins here"
          icon={<Clock />}
          badge="Smart Organization"
        />

        <EmptyState
          icon={<Archive />}
          title="Your Creative Journey Begins Here"
          description="Start generating amazing content and watch your creative empire come to life. Every piece of content you create will be intelligently organized here for easy access, inspiration, and portfolio building."
          actionLabel="Create Your First Masterpiece"
          onAction={() => {}}
        />

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="hover" className="text-center">
            <div className="p-3 rounded-xl bg-[var(--brand-primary)]20 text-[var(--brand-primary)] mx-auto w-fit mb-4">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="heading-4 mb-2">Smart Analytics</h3>
            <p className="body-sm">
              View performance and optimize your content strategy
            </p>
          </Card>
          
          <Card variant="hover" className="text-center">
            <div className="p-3 rounded-xl bg-[var(--color-success)]20 text-[var(--color-success)] mx-auto w-fit mb-4">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="heading-4 mb-2">Quick Actions</h3>
            <p className="body-sm">
              Reuse, remix, and repurpose your best content
            </p>
          </Card>
          
          <Card variant="hover" className="text-center">
            <div className="p-3 rounded-xl bg-[var(--brand-secondary)]20 text-[var(--brand-secondary)] mx-auto w-fit mb-4">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="heading-4 mb-2">Export & Share</h3>
            <p className="body-sm">
              Repurpose export formats for all platforms
            </p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <TabHeader
        title="Content History"
        subtitle={`${filteredItems.length} items in your creative library`}
        icon={<Clock />}
        badge={`${displayItems.filter(item => item.starred).length} starred`}
        actions={
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
            >
              {viewMode === "grid" ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={selectedItems.length === 0}
              onClick={() => onExportItems?.(filteredItems.filter(item => selectedItems.includes(item.id)))}
            >
              <Download className="w-4 h-4" />
              Export ({selectedItems.length})
            </Button>
          </div>
        }
      />

      {/* Search and Filters */}
      <Card>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search your content..."
                value={searchQuery}
                onChange={setSearchQuery}
                icon={<Search className="w-4 h-4" />}
              />
            </div>
            <Button
              variant="ghost"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[var(--border-primary)]"
              >
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Content Type
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="input-base"
                  >
                    <option value="all">All Types</option>
                    <option value="text">Text Content</option>
                    <option value="image">Images</option>
                    <option value="video">Videos</option>
                    <option value="analytics">Analytics</option>
                    <option value="strategy">Strategy</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Platform
                  </label>
                  <select
                    value={selectedPlatform}
                    onChange={(e) => setSelectedPlatform(e.target.value)}
                    className="input-base"
                  >
                    <option value="all">All Platforms</option>
                    <option value="YouTube">YouTube</option>
                    <option value="Instagram">Instagram</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Multi-Platform">Multi-Platform</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="input-base"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="performance">Performance</option>
                    <option value="views">Most Views</option>
                    <option value="alphabetical">A-Z</option>
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>

      {/* Bulk Actions */}
      {selectedItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between p-4 bg-[var(--brand-primary)]20 border border-[var(--brand-primary)]30 rounded-xl"
        >
          <div className="flex items-center space-x-4">
            <span className="font-medium text-[var(--text-primary)]">
              {selectedItems.length} item{selectedItems.length !== 1 ? 's' : ''} selected
            </span>
            <button
              onClick={clearSelection}
              className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            >
              Clear selection
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Archive className="w-4 h-4" />
              Archive
            </Button>
            <Button variant="ghost" size="sm">
              <Star className="w-4 h-4" />
              Star
            </Button>
            <Button variant="ghost" size="sm">
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
        </motion.div>
      )}

      {/* Content Grid/List */}
      <div className={
        viewMode === "grid" 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          : "space-y-4"
      }>
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card 
              variant="hover"
              className={`relative cursor-pointer ${
                selectedItems.includes(item.id) 
                  ? "ring-2 ring-[var(--brand-primary)] bg-[var(--brand-primary)]10" 
                  : ""
              }`}
              onClick={() => onViewItem?.(item)}
            >
              {/* Selection Checkbox */}
              <div className="absolute top-4 left-4 z-10">
                <input
                  type="checkbox"
                  checked={selectedItems.includes(item.id)}
                  onChange={(e) => {
                    e.stopPropagation();
                    toggleItemSelection(item.id);
                  }}
                  className="w-4 h-4 rounded border-[var(--border-primary)] bg-[var(--surface-tertiary)]"
                />
              </div>

              {/* Star Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onStarItem?.(item.id);
                }}
                className={`absolute top-4 right-4 z-10 p-1 rounded-lg transition-colors ${
                  item.starred 
                    ? "text-yellow-400 bg-yellow-400/20" 
                    : "text-[var(--text-tertiary)] hover:text-yellow-400 hover:bg-yellow-400/20"
                }`}
              >
                <Star className="w-4 h-4" fill={item.starred ? "currentColor" : "none"} />
              </button>

              <div className="pt-8">
                {/* Type Icon and Platform */}
                <div className="flex items-center justify-between mb-3">
                  <div 
                    className="p-2 rounded-lg flex items-center space-x-2"
                    style={{ backgroundColor: `${getTypeColor(item.type)}20`, color: getTypeColor(item.type) }}
                  >
                    {getTypeIcon(item.type)}
                    <span className="text-sm font-medium capitalize">{item.type}</span>
                  </div>
                  <Badge variant="neutral">{item.platform}</Badge>
                </div>

                {/* Title and Content */}
                <h3 className="heading-4 mb-2 line-clamp-2">{item.title}</h3>
                <p className="body-sm mb-4 line-clamp-3">{item.content}</p>

                {/* Tags */}
                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-[var(--surface-tertiary)] text-[var(--text-tertiary)] rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                    {item.tags.length > 3 && (
                      <span className="px-2 py-1 text-xs text-[var(--text-tertiary)]">
                        +{item.tags.length - 3} more
                      </span>
                    )}
                  </div>
                )}

                {/* Performance Metrics */}
                {item.performance && (
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-[var(--text-tertiary)]">Performance</span>
                      <span className="text-xs font-medium text-[var(--text-primary)]">{item.performance}%</span>
                    </div>
                    <ProgressBar 
                      value={item.performance} 
                      size="sm"
                      color={
                        item.performance >= 80 ? "var(--color-success)" :
                        item.performance >= 60 ? "var(--color-warning)" :
                        "var(--color-error)"
                      }
                    />
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)]">
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatTimeAgo(item.timestamp)}</span>
                    </span>
                    {item.views && (
                      <span className="flex items-center space-x-1">
                        <Eye className="w-3 h-3" />
                        <span>{item.views}</span>
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Copy content to clipboard
                      }}
                      className="p-1 hover:bg-[var(--surface-tertiary)] rounded"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteItem?.(item.id);
                      }}
                      className="p-1 hover:bg-red-500/20 hover:text-red-400 rounded"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Load More Button */}
      {filteredItems.length >= 20 && (
        <div className="text-center">
          <Button variant="ghost">
            <RefreshCw className="w-4 h-4" />
            Load More Items
          </Button>
        </div>
      )}
    </div>
  );
};

export default HistoryWorldClass;
